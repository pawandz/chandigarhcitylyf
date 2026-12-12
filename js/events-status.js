/**
 * Keeps event cards honest after the build date: labels each card by today's
 * date in India (On now / Today / This week / Coming up) and hides events
 * that have finished. If none are left, shows the list's empty message.
 */
const DAY = 86400000;
const istToday = () => new Date(Date.now() + 5.5 * 3600000).toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);

export function initEventStatus() {
  const cards = [...document.querySelectorAll('[data-event]')];
  if (!cards.length) return;
  const today = istToday();
  cards.forEach((card) => {
    const { start, end } = card.dataset;
    const status = card.querySelector('[data-event-status]');
    if (end < today) {
      card.hidden = true;
      return;
    }
    if ('tentative' in card.dataset) return;
    let label = 'Coming up';
    let state = 'soon';
    if (start <= today) {
      label = start === end ? 'Today' : 'On now';
      state = 'live';
    } else {
      const d = daysBetween(today, start);
      if (d === 1) label = 'Tomorrow';
      else if (d <= 7) label = 'This week';
    }
    status.textContent = label;
    card.dataset.state = state;
  });
  document.querySelectorAll('[data-events-list]').forEach((list) => {
    const empty = list.parentElement.querySelector('[data-events-empty]');
    if (empty) empty.hidden = [...list.querySelectorAll('[data-event]')].some((c) => !c.hidden);
  });
}
