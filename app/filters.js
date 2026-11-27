// Filtering and sorting for the deal board. Pure functions over the deal
// list, so the board, the detail pages and the stats all agree on them.

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedOf(deal) {
  return +(deal.was - deal.price).toFixed(2);
}

// A deal matches when its text contains the query and it passes every
// active filter. `filters` is { query, category, store, minDiscount }.
export function applyFilters(deals, filters) {
  const q = (filters.query || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q !== "") {
      const hay = `${d.title} ${d.store} ${d.category} ${d.note}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.category && filters.category !== "All" && d.category !== filters.category) return false;
    if (filters.store && filters.store !== "All" && d.store !== filters.store) return false;
    if (filters.minDiscount && discountOf(d) < filters.minDiscount) return false;
    return true;
  });
}

// sortKey: "discount" (biggest % off), "saved" (biggest dollars),
// "price" (lowest sale price), "verdict" (new lows first, then strong).
export function sortDeals(deals, sortKey) {
  const list = [...deals];
  const verdictRank = { "new-low": 0, strong: 1, routine: 2 };
  switch (sortKey) {
    case "saved":
      return list.sort((a, b) => savedOf(b) - savedOf(a) || discountOf(b) - discountOf(a));
    case "price":
      return list.sort((a, b) => a.price - b.price || discountOf(b) - discountOf(a));
    case "verdict":
      return list.sort(
        (a, b) => verdictRank[a.verdict] - verdictRank[b.verdict] || discountOf(b) - discountOf(a),
      );
    case "discount":
    default:
      return list.sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
  }
}

export function boardStats(deals) {
  const totalSaved = deals.reduce((sum, d) => sum + savedOf(d), 0);
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const biggest = deals.reduce((best, d) => (discountOf(d) > discountOf(best) ? d : best), deals[0]);
  return {
    count: deals.length,
    totalSaved: Math.round(totalSaved),
    newLows,
    biggestDiscount: discountOf(biggest),
    stores: [...new Set(deals.map((d) => d.store))].length,
  };
}
