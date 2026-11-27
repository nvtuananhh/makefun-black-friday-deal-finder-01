// Deal Beacon: the board and the deal pages, on hash routes.
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with its facts and cross-store comparison
// Filters live in the URL query too (#/?category=Home&sort=saved), so a
// filtered view can be linked and screenshotted as it stands.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { CHECKED_LABEL, CHECKED_SUMMARY, CATEGORIES, STORES, deals } from "./data.js";
import { applyFilters, sortDeals, boardStats } from "./filters.js";
import { board, dealPage, notFound } from "./views.js";

const app = document.getElementById("app");

// Every deal carries its own check time: the re-check time for the 20
// deals read again on 27 Nov 17:45 UTC, the first read (CHECKED_LABEL)
// for the rest. The board never claims a full re-check that did not happen.
const allDeals = deals.map((d) => ({ ...d, checkedLabel: d.checked || CHECKED_LABEL }));

function readStateFromHash() {
  const hash = location.hash || "#/";
  const [path, queryString] = hash.slice(2).split("?");
  const params = new URLSearchParams(queryString || "");
  return {
    path: path || "",
    query: params.get("q") || "",
    category: params.get("category") || "All",
    store: params.get("store") || "All",
    minDiscount: Number(params.get("min") || 0),
    sort: params.get("sort") || "verdict",
  };
}

function writeStateToHash(state) {
  const params = new URLSearchParams();
  if (state.query) params.set("q", state.query);
  if (state.category !== "All") params.set("category", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minDiscount) params.set("min", String(state.minDiscount));
  if (state.sort !== "verdict") params.set("sort", state.sort);
  const qs = params.toString();
  history.replaceState(null, "", `#/${qs ? "?" + qs : ""}`);
}

function renderBoard(state) {
  const shown = sortDeals(
    applyFilters(allDeals, {
      query: state.query,
      category: state.category,
      store: state.store,
      minDiscount: state.minDiscount,
    }),
    state.sort,
  );
  const stats = boardStats(allDeals);
  document.title = "Deal Beacon — Real Black Friday deals, checked 27 Nov 2026";
  app.innerHTML = board(shown, {
    query: state.query,
    category: state.category,
    store: state.store,
    minDiscount: state.minDiscount,
    sort: state.sort,
    categories: CATEGORIES,
    stores: STORES,
    checkedLabel: CHECKED_LABEL,
    checkedSummary: CHECKED_SUMMARY,
  }, stats);

  const rerender = () => {
    const next = {
      query: document.getElementById("q").value,
      category: document.getElementById("category").value,
      store: document.getElementById("store").value,
      minDiscount: Number(document.getElementById("minDiscount").value),
      sort: document.getElementById("sort").value,
    };
    writeStateToHash(next);
    renderBoard({ ...state, ...next });
  };
  document.getElementById("q").addEventListener("input", rerender);
  for (const id of ["category", "store", "minDiscount", "sort"]) {
    document.getElementById(id).addEventListener("change", rerender);
  }
}

function render() {
  window.__shotReady = false;
  const state = readStateFromHash();
  const match = state.path.match(/^deal\/([^/?]+)/);
  if (match) {
    const found = allDeals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Beacon`;
    app.innerHTML = found ? dealPage(found, allDeals) : notFound();
  } else {
    renderBoard(state);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
