// HTML for each page, built from the deal data. Every value is escaped before it goes
// into the page. Prices, discounts and savings are computed from data.js, never typed.

import { usd, pctOff, saved, checkedAt, esc } from "./format.js";
import { SIGNALS } from "./data.js";

function signalBadge(d) {
  const s = SIGNALS[d.signal];
  return `<span class="signal signal-${esc(d.signal)}">${esc(s.label)}</span>`;
}

function dealCard(d) {
  return `<li class="card">
  <a class="card-title" href="#/deal/${encodeURIComponent(d.id)}">${esc(d.title)}</a>
  <p class="card-store">${esc(d.store)} &middot; ${esc(d.category)}</p>
  <p class="card-price"><strong>${usd(d.price)}</strong> <s>${usd(d.was)}</s> <span class="off">${pctOff(d)}% off</span></p>
  <p class="card-save">You save ${usd(saved(d))}</p>
  <p class="card-signal">${signalBadge(d)}</p>
  <p class="card-checked">Checked ${checkedAt(d.checked)}</p>
  <p><a class="store-link" href="${esc(d.url)}" rel="noopener">Find it at ${esc(d.store)} &rarr;</a></p>
</li>`;
}

export function dealRows(list) {
  if (list.length === 0) return '<li class="empty">No deal matches. Try a different search or filter.</li>';
  return list.map(dealCard).join("");
}

export function home(deals, state) {
  const cats = [...new Set(deals.map((d) => d.category))];
  const stores = [...new Set(deals.map((d) => d.store))];
  const catOptions = cats.map((c) => `<option value="${esc(c)}"${state.category === c ? " selected" : ""}>${esc(c)}</option>`).join("");
  const storeOptions = stores.map((s) => `<option value="${esc(s)}"${state.store === s ? " selected" : ""}>${esc(s)}</option>`).join("");
  const sortOptions = [
    ["discount", "Biggest discount"],
    ["savings", "Biggest saving"],
    ["price", "Lowest price"],
    ["price-desc", "Highest price"],
  ]
    .map(([v, l]) => `<option value="${v}"${state.sort === v ? " selected" : ""}>${l}</option>`)
    .join("");
  return `<p class="intro">Black Friday deals, checked today — real prices, honest verdicts. Every price was read in the named source on 28 Nov 2026.</p>
<form class="filters" id="filters">
  <label>Search <input type="search" id="q" value="${esc(state.q)}" placeholder="TV, AirPods, Dyson&hellip;"></label>
  <label>Category <select id="category"><option value="">All categories</option>${catOptions}</select></label>
  <label>Store <select id="store"><option value="">All stores</option>${storeOptions}</select></label>
  <label>Discount <select id="minoff"><option value="0">Any discount</option><option value="25"${state.minOff === 25 ? " selected" : ""}>25% off or more</option><option value="40"${state.minOff === 40 ? " selected" : ""}>40% off or more</option><option value="50"${state.minOff === 50 ? " selected" : ""}>50% off or more</option></select></label>
  <label>Sort by <select id="sort">${sortOptions}</select></label>
</form>
<p class="count" id="count"></p>
<ul class="deals" id="deal-list">${dealRows(applyFilters(deals, state))}</ul>`;
}

export function applyFilters(deals, state) {
  const q = state.q.trim().toLowerCase();
  let list = deals.filter(
    (d) =>
      (q === "" || `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) &&
      (state.category === "" || d.category === state.category) &&
      (state.store === "" || d.store === state.store) &&
      pctOff(d) >= state.minOff,
  );
  if (state.sort === "savings") list = [...list].sort((a, b) => saved(b) - saved(a));
  else if (state.sort === "price") list = [...list].sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
  else list = [...list].sort((a, b) => pctOff(b) - pctOff(a));
  return list;
}

export function dealPage(d, all) {
  const s = SIGNALS[d.signal];
  const also = (d.also || [])
    .map((a) => `<li>${esc(a.store)}: <strong>${usd(a.price)}</strong></li>`)
    .join("");
  const sameCategory = all
    .filter((x) => x.category === d.category && x.id !== d.id)
    .slice(0, 3)
    .map((x) => `<li><a href="#/deal/${encodeURIComponent(x.id)}">${esc(x.title)}</a> — ${usd(x.price)} at ${esc(x.store)} (${pctOff(x)}% off)</li>`)
    .join("");
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>${esc(d.title)}</h1>
<p class="deal-signal">${signalBadge(d)} <strong>${esc(s.label)}.</strong> ${esc(d.evidence)}</p>
<dl class="deal-facts">
  <dt>Store</dt><dd>${esc(d.store)}</dd>
  <dt>Category</dt><dd>${esc(d.category)}</dd>
  <dt>Sale price</dt><dd><strong>${usd(d.price)}</strong></dd>
  <dt>Usual price</dt><dd><s>${usd(d.was)}</s></dd>
  <dt>Discount</dt><dd>${pctOff(d)}% off — you save ${usd(saved(d))}</dd>
  <dt>Checked</dt><dd>${checkedAt(d.checked)}</dd>
  <dt>Read in</dt><dd>${esc(d.source)}</dd>
</dl>
${also ? `<h2>Same product, other stores</h2><ul class="also">${also}</ul>` : ""}
<p><a class="store-link big" href="${esc(d.url)}" rel="noopener">Find it at ${esc(d.store)} &rarr;</a></p>
<h2>More ${esc(d.category)} deals</h2>
<ul class="more">${sameCategory}</ul>`;
}

export function missing() {
  return `<p><a href="#/">&larr; All deals</a></p><h1>Deal not found</h1><p>That deal is not on this board.</p>`;
}
