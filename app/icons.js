// Drawn product thumbnails for the deal cards. Every icon is a small
// inline SVG drawn here — no network request, no other site's photo.
// iconFor picks one by the deal's title, most specific keyword first.

const WRAP = (inner) =>
  `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const ICONS = {
  earbuds:
    '<circle cx="8" cy="8" r="3"/><path d="M8 11v7"/><circle cx="16" cy="8" r="3"/><path d="M16 11v7"/>',
  headphones:
    '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/>',
  watch:
    '<rect x="7" y="7" width="10" height="10" rx="3"/><path d="M10 7V4h4v3M10 17v3h4v-3"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  laptop:
    '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M2 18h20"/><path d="M10 18v-3"/>',
  phone:
    '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
  tablet:
    '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/>',
  ereader:
    '<rect x="6" y="3" width="12" height="18" rx="1.5"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  speaker:
    '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="12" r="0.8" fill="currentColor"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6M12 17v4"/>',
  vacuum:
    '<path d="M12 3v6"/><rect x="8" y="9" width="8" height="9" rx="3"/><path d="M6 18h12"/><path d="M9 21h6"/>',
  purifier:
    '<circle cx="12" cy="11" r="7"/><path d="M12 11V6M12 11l4.5 2.5M12 11l-4.5 2.5"/><path d="M8 21h8"/>',
  mixer:
    '<path d="M4 20h16"/><path d="M7 20v-3"/><rect x="10" y="5" width="10" height="5" rx="2"/><path d="M10 10H8a3 3 0 0 0-3 3v2"/><path d="M14 10v4"/>',
  airfryer:
    '<rect x="6" y="4" width="12" height="6" rx="2"/><path d="M8 10v5a4 4 0 0 0 4 4h0a4 4 0 0 0 4-4v-5"/><path d="M10 14h4"/>',
  drink:
    '<path d="M7 8h10l-1.5 12a2 2 0 0 1-2 1.8h-3a2 2 0 0 1-2-1.8z"/><path d="M13 8l2-5"/><path d="M9 13h6"/>',
  coffee:
    '<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 5c0-1 1-1 1-2M12 5c0-1 1-1 1-2"/>',
  lego:
    '<rect x="4" y="10" width="16" height="8" rx="1"/><path d="M8 10V7h3v3M13 10V7h3v3"/>',
  game: '<path d="M7 8h10a5 5 0 0 1 5 5v1a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-1a5 5 0 0 1 5-5z"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="0.9" fill="currentColor"/><circle cx="17.5" cy="13.5" r="0.9" fill="currentColor"/>',
  toy: '<rect x="4" y="14" width="7" height="7" rx="1"/><rect x="13" y="14" width="7" height="7" rx="1"/><rect x="8.5" y="4" width="7" height="7" rx="1"/>',
  tracker:
    '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/>',
  tag: '<path d="M3 11V4a1 1 0 0 1 1-1h7l9 9-8 8-9-9z"/><circle cx="8" cy="8" r="1.5"/>',
};

// Most specific first: "airpods max" must beat "airpods", "quest" must
// beat the generic game keywords, and so on.
const RULES = [
  [/airpods max/i, "headphones"],
  [/airpods|beats solo/i, "earbuds"],
  [/wh-1000|quietcomfort|beats studio/i, "headphones"],
  [/echo spot/i, "speaker"],
  [/watch/i, "watch"],
  [/macbook|omnibook/i, "laptop"],
  [/pixel|galaxy s|iphone/i, "phone"],
  [/ipad|galaxy tab/i, "tablet"],
  [/kindle/i, "ereader"],
  [/airtag/i, "tracker"],
  [/quest|switch 2|god of war/i, "game"],
  [/tv|oled|quantum|roku|fire tv/i, "tv"],
  [/dyson|shark.*vacuum|shark navigator|shark detect/i, "vacuum"],
  [/hepa|air purifier/i, "purifier"],
  [/kitchenaid|stand mixer/i, "mixer"],
  [/ninja crispi|cuisinart/i, "airfryer"],
  [/slushi/i, "drink"],
  [/keurig|coffee/i, "coffee"],
  [/lego/i, "lego"],
  [/bluey|pokemon|barbie/i, "toy"],
];

export function iconFor(deal) {
  const title = deal.title || "";
  for (const [re, key] of RULES) {
    if (re.test(title)) return WRAP(ICONS[key]);
  }
  return WRAP(ICONS.tag);
}
