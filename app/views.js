// HTML for the board and the deal pages. Every value from the data is
// escaped before it reaches the page, and every price is formatted the
// same way, so the discount a card shows always matches its two prices.

import { discountOf, savedOf } from "./filters.js";
import { iconFor } from "./icons.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

const VERDICT_LABEL = { "new-low": "NEW LOW", strong: "STRONG DEAL", routine: "ROUTINE SALE" };
const VERDICT_TEXT = {
  "new-low": "Lowest price tracked this season.",
  strong: "A genuinely good price.",
  routine: "A real discount — but a small one, or against a list price that moved up.",
};

export function verdictBadge(deal) {
  return `<span class="verdict verdict-${deal.verdict}" title="${escape(VERDICT_TEXT[deal.verdict])}">${VERDICT_LABEL[deal.verdict]}</span>`;
}

export function dealCard(deal) {
  const pct = discountOf(deal);
  return `<article class="card">
  <div class="card-top">
    <span class="store">${escape(deal.store)}</span>
    <span class="category">${escape(deal.category)}</span>
  </div>
  <div class="card-main">
    <span class="thumb" aria-hidden="true">${iconFor(deal)}</span>
    <div class="card-body">
      <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h3>
      <p class="prices"><span class="price">${usd(deal.price)}</span> <s>${usd(deal.was)}</s> <span class="off">−${pct}%</span></p>
    </div>
  </div>
  <div class="save-row"><span class="save">You save ${usd(savedOf(deal))}</span>${verdictBadge(deal)}</div>
  <p class="note">${escape(deal.note)}</p>
  <p class="meta">Checked ${escape(deal.checkedLabel)} · ${escape(deal.source)}</p>
  <p class="cta"><a class="btn" href="${escape(deal.url)}" target="_blank" rel="noopener">View at ${escape(deal.store)} ↗</a>
  <a class="details" href="#/deal/${encodeURIComponent(deal.id)}">Details</a></p>
</article>`;
}

export function board(deals, filters, stats) {
  const cards = deals.map(dealCard).join("\n");
  const empty =
    deals.length === 0
      ? '<p class="empty">No deal matches those filters. Try clearing the search or lowering the discount.</p>'
      : "";
  return `<section class="hero">
  <p class="kicker">BLACK FRIDAY · 27 NOV 2026 · CYBER MONDAY 30 NOV</p>
  <h1>Deal Beacon</h1>
  <p class="tagline">Every price read at the store or in a source that names it — with an honest verdict.</p>
  <ul class="stats">
    <li><strong>${stats.count}</strong> deals checked</li>
    <li><strong>${stats.newLows}</strong> new lows</li>
    <li><strong>${stats.stores}</strong> stores</li>
    <li><strong>$${stats.totalSaved.toLocaleString("en-US")}</strong> total savings</li>
    <li><strong>−${stats.biggestDiscount}%</strong> deepest cut</li>
  </ul>
  <p class="checked-line">${escape(filters.checkedSummary)} · Prices move fast — confirm at checkout.</p>
</section>
<section class="controls" aria-label="Find a deal">
  <label class="search-label">Search <input id="q" type="search" placeholder="Try “AirPods”, “Dyson”, “LEGO”…" value="${escape(filters.query)}"></label>
  <label>Category
    <select id="category">
      <option value="All">All categories</option>
      ${filters.categories.map((c) => `<option value="${escape(c)}"${c === filters.category ? " selected" : ""}>${escape(c)}</option>`).join("")}
    </select>
  </label>
  <label>Store
    <select id="store">
      <option value="All">All stores</option>
      ${filters.stores.map((s) => `<option value="${escape(s)}"${s === filters.store ? " selected" : ""}>${escape(s)}</option>`).join("")}
    </select>
  </label>
  <label>Discount
    <select id="minDiscount">
      <option value="0">Any discount</option>
      <option value="30"${filters.minDiscount === 30 ? " selected" : ""}>30% off or more</option>
      <option value="40"${filters.minDiscount === 40 ? " selected" : ""}>40% off or more</option>
      <option value="50"${filters.minDiscount === 50 ? " selected" : ""}>50% off or more</option>
    </select>
  </label>
  <label>Sort by
    <select id="sort">
      <option value="verdict"${filters.sort === "verdict" ? " selected" : ""}>New lows first</option>
      <option value="discount"${filters.sort === "discount" ? " selected" : ""}>Biggest % off</option>
      <option value="saved"${filters.sort === "saved" ? " selected" : ""}>Biggest $ saved</option>
      <option value="price"${filters.sort === "price" ? " selected" : ""}>Lowest price</option>
    </select>
  </label>
</section>
<p class="count-line" id="count-line">Showing <strong>${deals.length}</strong> of ${stats.count} deals</p>
<section class="grid" id="grid">${cards}${empty}</section>
<section class="how">
  <h2>How to read this board</h2>
  <ul>
    <li><span class="verdict verdict-new-low">NEW LOW</span> — the lowest price tracked for this item this season.</li>
    <li><span class="verdict verdict-strong">STRONG DEAL</span> — a genuinely good price, worth buying now.</li>
    <li><span class="verdict verdict-routine">ROUTINE SALE</span> — a real discount, but small, or measured against a list price that moved up first.</li>
  </ul>
  <p>Every deal lists where its price was read and when. A deal whose store link opens no matching product, or whose price no store or source supports, does not belong here — if you find one, it was checked wrong and should be reported.</p>
</section>`;
}

export function dealPage(deal, allDeals) {
  const pct = discountOf(deal);
  const comparison =
    deal.alsoAt.length > 0
      ? `<h2>Same product at other stores</h2>
<table class="compare">
  <tr><th>Store</th><th>Price</th><th>vs this deal</th></tr>
  <tr class="here"><td>${escape(deal.store)} (this deal)</td><td>${usd(deal.price)}</td><td>—</td></tr>
  ${deal.alsoAt
    .map(
      (o) =>
        `<tr><td>${escape(o.store)}</td><td>${usd(o.price)}</td><td>${o.price > deal.price ? usd(o.price - deal.price) + " more" : o.price < deal.price ? usd(deal.price - o.price) + " cheaper" : "same price"}</td></tr>`,
    )
    .join("")}
</table>
<p class="compare-note">Compared where a second store's price could be checked today; other stores may match it.</p>`
      : `<h2>Same product at other stores</h2><p>No second store price could be checked for this item today — the price above is the one to beat.</p>`;
  const siblings = allDeals
    .filter((d) => d.category === deal.category && d.id !== deal.id)
    .slice(0, 3);
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="card-top"><span class="store">${escape(deal.store)}</span><span class="category">${escape(deal.category)}</span></p>
  <h1>${escape(deal.title)}</h1>
  <p class="prices big"><span class="price">${usd(deal.price)}</span> <s>${usd(deal.was)}</s> <span class="off">−${pct}%</span></p>
  <p class="save big">You save ${usd(savedOf(deal))} (${pct}% off the usual price)</p>
  <p class="verdict-row">${verdictBadge(deal)} <span class="verdict-why">${escape(VERDICT_TEXT[deal.verdict])}</span></p>
  <p class="note big">${escape(deal.note)}</p>
  ${comparison}
  <dl class="facts">
    <dt>Store</dt><dd>${escape(deal.store)}</dd>
    <dt>Category</dt><dd>${escape(deal.category)}</dd>
    <dt>Sale price</dt><dd>${usd(deal.price)}</dd>
    <dt>Usual price</dt><dd>${usd(deal.was)}</dd>
    <dt>Discount</dt><dd>${pct}% off — ${usd(savedOf(deal))} saved</dd>
    <dt>Price checked</dt><dd>${escape(deal.checkedLabel)}</dd>
    <dt>Price read in</dt><dd>${escape(deal.source)}</dd>
  </dl>
  <p class="cta"><a class="btn big-btn" href="${escape(deal.url)}" target="_blank" rel="noopener">View it at ${escape(deal.store)} ↗</a></p>
  ${
    siblings.length > 0
      ? `<h2>More ${escape(deal.category)} deals</h2><div class="grid small">${siblings.map(dealCard).join("")}</div>`
      : ""
  }
</article>`;
}

export function notFound() {
  return `<h1>Deal not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
