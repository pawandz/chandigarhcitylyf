<?php
/**
 * Chandigarhcitylyf MCP server: stateless Streamable HTTP, served at /mcp.
 * Read-only. Answers from mcp-data.json, which `npm run build` generates.
 * It stores nothing, sends nothing and needs no login.
 */
declare(strict_types=1);

const PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18'];
const MAX_BODY = 65536;

ini_set('display_errors', '0');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id');
header('Cache-Control: no-store');

function send(int $status, ?array $body = null): void
{
    http_response_code($status);
    if ($body !== null) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
    exit;
}

function fail(int $status, $id, int $code, string $message): void
{
    send($status, ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]]);
}

function norm($value): string
{
    $s = (string) $value;
    if (class_exists('Normalizer')) {
        $s = preg_replace('/[\x{0300}-\x{036f}]/u', '', Normalizer::normalize($s, Normalizer::FORM_D) ?: $s) ?? $s;
    } else {
        $s = strtr($s, ['é' => 'e', 'É' => 'E', 'è' => 'e', 'ñ' => 'n']);
    }
    return trim(function_exists('mb_strtolower') ? mb_strtolower($s, 'UTF-8') : strtolower($s));
}

function has(string $haystack, string $needle): bool
{
    return $needle === '' || strpos(norm($haystack), $needle) !== false;
}

function hasWords(string $haystack, string $query): bool
{
    foreach (preg_split('/\s+/u', $query, -1, PREG_SPLIT_NO_EMPTY) ?: [] as $word) {
        if (!has($haystack, $word)) {
            return false;
        }
    }
    return true;
}

/** Runs a tool. Returns null when the name is unknown. */
function callTool(array $data, string $name, array $args): ?array
{
    $text = static fn(string $key): string => norm($args[$key] ?? '');
    $limit = min(max((int) ($args['limit'] ?? 10), 1), 50);
    $pick = static fn(array $rows, callable $match): array => array_slice(array_values(array_filter($rows, $match)), 0, $limit);

    switch ($name) {
        case 'search_famous_people':
            [$q, $field] = [$text('query'), $text('field')];
            $rows = $pick($data['people'], static fn($p) => has($p['field'], $field)
                && hasWords("{$p['name']} {$p['role']} {$p['summary']} {$p['field']}", $q));
            return ['count' => count($rows), 'people' => $rows];

        case 'search_creators':
            [$q, $niche, $location] = [ltrim($text('query'), '@'), $text('niche'), $text('location')];
            $rows = $pick($data['creators'], static fn($c) => ($location === '' || norm($c['location']) === $location)
                && has(implode("\n", $c['niches']), $niche)
                && hasWords("{$c['name']} {$c['handle']} {$c['bio']} " . implode(' ', $c['niches']), $q));
            return ['count' => count($rows), 'directory' => $data['creatorsPage'], 'creators' => $rows];

        case 'list_upcoming_events':
            $today = (new DateTime('now', new DateTimeZone('Asia/Kolkata')))->format('Y-m-d');
            $category = $text('category');
            $rows = $pick($data['events'], static fn($e) => $e['end'] >= $today && has($e['category'], $category));
            return ['lastChecked' => $data['eventsReviewed'], 'page' => $data['eventsPage'], 'count' => count($rows), 'events' => $rows];

        case 'list_stories':
            [$q, $category] = [$text('query'), $text('category')];
            $rows = $pick($data['stories'], static fn($s) => has($s['category'], $category)
                && hasWords("{$s['title']} {$s['summary']} {$s['category']}", $q));
            return ['count' => count($rows), 'stories' => $rows];

        case 'get_contact_details':
            return $data['contact'];
    }
    return null;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    send(204);
}
if ($method !== 'POST') {
    header('Allow: POST, OPTIONS');
    fail(405, null, -32600, 'This is an MCP endpoint. Send JSON-RPC messages with POST.');
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false || strlen($raw) > MAX_BODY) {
    fail(413, null, -32600, 'Request too large');
}
$msg = json_decode($raw, true, 32);
if (json_last_error() !== JSON_ERROR_NONE) {
    fail(400, null, -32700, 'Parse error');
}
if (!is_array($msg) || ($msg['jsonrpc'] ?? null) !== '2.0') {
    fail(400, null, -32600, 'Invalid request');
}
if (!array_key_exists('id', $msg) || !isset($msg['method'])) {
    send(202); // notification or client response: nothing to answer
}
$id = $msg['id'];
if (!is_string($msg['method']) || !(is_string($id) || is_int($id))) {
    fail(400, null, -32600, 'Invalid request');
}
$version = $_SERVER['HTTP_MCP_PROTOCOL_VERSION'] ?? null;
if ($version !== null && $msg['method'] !== 'initialize' && !in_array($version, PROTOCOL_VERSIONS, true)) {
    fail(400, $id, -32600, 'Unsupported MCP-Protocol-Version. Supported: ' . implode(', ', PROTOCOL_VERSIONS));
}

// Decoded twice: objects for definitions (keeps {} as {}), arrays for searching.
$json = (string) file_get_contents(__DIR__ . '/mcp-data.json');
$defs = json_decode($json);
$data = json_decode($json, true);
if (!$defs || !$data) {
    fail(500, $id, -32603, 'Internal error');
}
$params = is_array($msg['params'] ?? null) ? $msg['params'] : [];

switch ($msg['method']) {
    case 'initialize':
        $asked = $params['protocolVersion'] ?? '';
        $result = [
            'protocolVersion' => in_array($asked, PROTOCOL_VERSIONS, true) ? $asked : PROTOCOL_VERSIONS[0],
            'capabilities' => $defs->capabilities,
            'serverInfo' => $defs->serverInfo,
            'instructions' => $defs->instructions,
        ];
        break;

    case 'ping':
        $result = new stdClass();
        break;

    case 'tools/list':
        $result = ['tools' => $defs->tools];
        break;

    case 'tools/call':
        $name = $params['name'] ?? null;
        $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
        foreach ($args as $value) {
            if ($value !== null && !is_scalar($value)) {
                fail(200, $id, -32602, 'Tool arguments must be strings or numbers');
            }
        }
        $out = is_string($name) ? callTool($data, $name, $args) : null;
        if ($out === null) {
            fail(200, $id, -32602, 'Unknown tool');
        }
        $result = [
            'content' => [['type' => 'text', 'text' => json_encode($out, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]],
            'isError' => false,
        ];
        break;

    default:
        fail(200, $id, -32601, 'Method not found');
}
send(200, ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]);
