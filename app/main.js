// A deal finder: every deal and a page for each, on hash routes. The deals are in
// data.js, so the site needs no network to show them; each deal links out to its store.
//
//   #/                 the board, with search, category, store and discount filters
//   #/category/<name>  the board with one category already picked
//   #/deal/<id>        one deal, with its verdict and other-store prices
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from "./data.js";
import { dealPage, home, dealRows, applyFilters, missing } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", category: "", store: "", minOff: 0, sort: "discount" };

function currentList() {
  const list = applyFilters(deals, state);
  const el = document.getElementById("deal-list");
  if (el) el.innerHTML = dealRows(list);
  const count = document.getElementById("count");
  if (count) count.textContent = `${list.length} of ${deals.length} deals`;
}

function wireFilters() {
  const q = document.getElementById("q");
  const category = document.getElementById("category");
  const store = document.getElementById("store");
  const minoff = document.getElementById("minoff");
  const sort = document.getElementById("sort");
  if (q) q.addEventListener("input", () => { state.q = q.value; currentList(); });
  if (category) category.addEventListener("change", () => { state.category = category.value; currentList(); });
  if (store) store.addEventListener("change", () => { state.store = store.value; currentList(); });
  if (minoff) minoff.addEventListener("change", () => { state.minOff = Number(minoff.value); currentList(); });
  if (sort) sort.addEventListener("change", () => { state.sort = sort.value; currentList(); });
  const form = document.getElementById("filters");
  if (form) form.addEventListener("submit", (e) => e.preventDefault());
}

function render() {
  window.__shotReady = false;
  const dealMatch = location.hash.match(/^#\/deal\/([^/?]+)/);
  const catMatch = location.hash.match(/^#\/category\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    app.innerHTML = found ? dealPage(found, deals) : missing();
  } else {
    if (catMatch) state.category = decodeURIComponent(catMatch[1]);
    document.title = "DealHound — Black Friday deal finder";
    app.innerHTML = home(deals, state);
    wireFilters();
    currentList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
