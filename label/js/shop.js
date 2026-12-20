// Shop listing: hide products the owner has turned off. If the availability
// fetch fails the listing stays as published (the server still enforces).
// A card published with `hidden` is an unreleased product: it appears only once
// the api says it is on, never by default.
import { loadConfig, productOn } from './api.js';
import { h } from './dom.js';
import './site.js';

try {
  const config = await loadConfig();
  const cards = [...document.querySelectorAll('.grid a.card')];
  let shown = 0;
  for (const card of cards) {
    const id = (card.getAttribute('href') || '').split('/').filter(Boolean).pop();
    if (card.hidden) card.hidden = config.availability?.[id]?.enabled !== true;
    else if (id) card.hidden = !productOn(config, id);
    if (!card.hidden) shown += 1;
  }
  if (cards.length && !shown) {
    document.querySelector('.grid')?.after(h('p', { class: 'hint', role: 'status' }, 'Nothing is available right now. Check back soon.'));
  }
} catch {
  /* keep the static listing */
}
