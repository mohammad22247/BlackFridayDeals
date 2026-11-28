// DealHound app logic: renders the 40 verified deals, filters them by search,
// category, store and minimum discount, sorts them, and builds the
// "same product, compared across stores" strip. Filter state lives in the URL
// query string, so a filtered view is a real state of the page.

import { DEALS, COMPARE_GROUPS, CHECKED } from "./deals.js";

const grid = document.getElementById("deals");
const countLine = document.getElementById("count-line");
const compareBox = document.getElementById("compare-list");
const searchBox = document.getElementById("q");
const catBox = document.getElementById("cat");
const storeBox = document.getElementById("store");
const minBox = document.getElementById("minoff");
const sortBox = document.getElementById("sort");
const newlowBox = document.getElementById("newlow");

const money = (n) => "$" + n.toFixed(2).replace(/\.00$/, "");
const pctOff = (d) => Math.round((1 - d.sale / d.usual) * 100);
const saved = (d) => d.usual - d.sale;

function stateFromUrl() {
  const p = new URLSearchParams(location.search);
  return {
    q: (p.get("q") || "").trim(),
    cat: p.get("cat") || "all",
    store: p.get("store") || "all",
    min: parseInt(p.get("min") || "0", 10) || 0,
    sort: p.get("sort") || "discount",
    newlow: p.get("newlow") === "1",
  };
}

function applyStateToControls(s) {
  searchBox.value = s.q;
  catBox.value = s.cat;
  storeBox.value = s.store;
  minBox.value = String(s.min);
  sortBox.value = s.sort;
  newlowBox.checked = s.newlow;
}

function stateToUrl(s) {
  const p = new URLSearchParams();
  if (s.q) p.set("q", s.q);
  if (s.cat !== "all") p.set("cat", s.cat);
  if (s.store !== "all") p.set("store", s.store);
  if (s.min) p.set("min", String(s.min));
  if (s.sort !== "discount") p.set("sort", s.sort);
  if (s.newlow) p.set("newlow", "1");
  const qs = p.toString();
  history.replaceState(null, "", qs ? "?" + qs : location.pathname);
}

function filterDeals(s) {
  const q = s.q.toLowerCase();
  let list = DEALS.filter((d) => {
    if (q && !(d.name + " " + d.store + " " + d.cat).toLowerCase().includes(q)) return false;
    if (s.cat !== "all" && d.cat !== s.cat) return false;
    if (s.store !== "all" && d.store !== s.store) return false;
    if (pctOff(d) < s.min) return false;
    if (s.newlow && d.signal !== "NEW LOW") return false;
    return true;
  });
  const by = {
    discount: (a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a),
    savings: (a, b) => saved(b) - saved(a),
    price: (a, b) => a.sale - b.sale,
    newlow: (a, b) => (a.signal === "NEW LOW" ? 0 : 1) - (b.signal === "NEW LOW" ? 0 : 1) || pctOff(b) - pctOff(a),
  };
  list = list.slice().sort(by[s.sort] || by.discount);
  return list;
}

function signalClass(signal) {
  return "sig-" + signal.toLowerCase().replace(" ", "");
}

function cardHtml(d) {
  const pct = pctOff(d);
  const per = d.per ? "/" + d.per : "";
  return `
  <article class="card">
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="signal ${signalClass(d.signal)}">${d.signal}</span>
    </div>
    <h3>${d.name}</h3>
    <p class="cat">${d.cat}</p>
    <div class="prices">
      <span class="sale">${money(d.sale)}${per}</span>
      <span class="usual">${money(d.usual)}${per}</span>
      <span class="off">-${pct}%</span>
    </div>
    <p class="save">You save ${money(saved(d))}</p>
    <p class="note">${d.note}</p>
    <p class="meta">Checked ${CHECKED} · Source: ${d.source}</p>
    <a class="go" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
  </article>`;
}

function renderCompare() {
  compareBox.innerHTML = COMPARE_GROUPS.map((name) => {
    const rows = DEALS.filter((d) => d.name === name).sort((a, b) => a.sale - b.sale);
    if (rows.length < 2) return "";
    const bestPrice = rows[0].sale;
    const cells = rows
      .map(
        (d) =>
          `<li${d.sale === bestPrice ? ' class="best"' : ""}><span>${d.store}</span><b>${money(d.sale)}</b>${d.sale === bestPrice ? " ★ cheapest" : ""}</li>`,
      )
      .join("");
    return `<div class="compare-card"><h3>${name}</h3><ul>${cells}</ul></div>`;
  }).join("");
}

function render() {
  const s = stateFromUrl();
  applyStateToControls(s);
  const list = filterDeals(s);
  grid.innerHTML = list.length
    ? list.map(cardHtml).join("")
    : `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  countLine.textContent = `Showing ${list.length} of ${DEALS.length} deals · sorted by ${sortBox.options[sortBox.selectedIndex].text.toLowerCase()} · all prices checked ${CHECKED}`;
}

function readControls() {
  const s = {
    q: searchBox.value.trim(),
    cat: catBox.value,
    store: storeBox.value,
    min: parseInt(minBox.value, 10) || 0,
    sort: sortBox.value,
    newlow: newlowBox.checked,
  };
  stateToUrl(s);
  render();
}

for (const el of [searchBox, catBox, storeBox, minBox, sortBox, newlowBox]) {
  el.addEventListener(el === searchBox ? "input" : "change", readControls);
}

renderCompare();
render();
