// USPS Priority Mail shipping: exact commercial (online-label) rate by
// billed weight and zone from origin Colorado Springs, CO 80910.
// Rates: USPS Notice 123, effective Oct 4, 2026 (temporary holiday prices
// through Jan 17, 2027), Priority Mail Commercial table, verified Dec 31,
// 2026. UPDATE THIS TABLE when USPS prices change (next: Jan 17, 2027).
// Customer pays shipping; capped at $19.95 by default (Joe, Dec 31, 2026);
// free over $75; free local pickup; no processing fee.

export const ORIGIN = { zip: "80910", lat: 38.83, lon: -104.82 };
export const PADDED_FLAT_RATE_CENTS = 1284; // Padded Flat Rate Envelope, commercial
export const FALLBACK_CENTS = 1495; // used only when ZIP is missing/invalid
export const DEFAULT_CAP_CENTS = 1995; // $19.95 cap, Joe Dec 31, 2026

// Cents by billed weight (lb, rounded up) x zone 1-8.
const RATES: number[][] = [
  [944, 972, 1011, 1080, 1382, 1532, 1593, 1607], // 1
  [950, 979, 1018, 1119, 1402, 1619, 1716, 1722], // 2
  [985, 1011, 1115, 1308, 1741, 1971, 2136, 2142], // 3
  [1162, 1187, 1317, 1561, 2163, 2626, 2851, 2857], // 4
  [1204, 1221, 1367, 1637, 2327, 2810, 3085, 3093], // 5
  [1242, 1249, 1409, 1711, 2482, 2991, 3310, 3365], // 6
  [1284, 1303, 1461, 1811, 2664, 3203, 3574, 3672], // 7
  [1313, 1325, 1556, 1862, 2766, 3325, 3735, 3890], // 8
  [1415, 1428, 1649, 1943, 2859, 3438, 3885, 4100], // 9
  [1515, 1528, 1731, 2027, 2953, 3549, 4032, 4303], // 10
  [1648, 1661, 1857, 2148, 3330, 3925, 4463, 4790], // 11
  [1733, 1744, 1926, 2230, 3447, 4061, 4639, 5010], // 12
  [1808, 1820, 1998, 2315, 3584, 4215, 4830, 5239], // 13
  [1879, 1892, 2070, 2401, 3736, 4387, 5044, 5485], // 14
  [1944, 1957, 2142, 2496, 3910, 4584, 5282, 5745], // 15
  [2006, 2018, 2215, 2573, 4108, 4804, 5546, 6025], // 16
  [2061, 2074, 2298, 2687, 4321, 5035, 5825, 6307], // 17
  [2114, 2126, 2398, 2822, 4574, 5311, 6153, 6627], // 18
  [2141, 2153, 2424, 2880, 4688, 5483, 6321, 6832], // 19
  [2161, 2174, 2459, 2934, 4866, 5687, 6668, 7191], // 20
];

// Approximate destination-area coordinates by 3-digit ZIP prefix range,
// used only to determine the USPS zone (distance band from origin).
// [firstPrefix, lastPrefix, lat, lon]
const AREAS: [number, number, number, number][] = [
  [6, 9, 18.2, -66.5], [10, 27, 42.3, -71.8], [28, 29, 41.7, -71.5],
  [30, 38, 43.7, -71.6], [39, 49, 45.4, -69.0], [50, 59, 44.1, -72.7],
  [60, 69, 41.6, -72.7], [70, 89, 40.2, -74.7], [100, 119, 40.8, -73.9],
  [120, 149, 42.9, -75.5], [150, 196, 40.9, -77.8], [197, 199, 39.0, -75.5],
  [200, 205, 38.9, -77.0], [206, 219, 39.0, -76.8], [220, 246, 37.5, -78.7],
  [247, 268, 38.6, -80.6], [270, 289, 35.5, -79.4], [290, 299, 33.9, -80.9],
  [300, 319, 32.7, -83.4], [320, 339, 28.6, -81.7], [340, 349, 26.8, -80.8],
  [350, 369, 32.8, -86.8], [370, 385, 35.9, -86.4], [386, 397, 32.7, -89.7],
  [398, 399, 31.0, -84.3], [400, 427, 37.8, -84.9], [430, 459, 40.3, -82.8],
  [460, 479, 39.9, -86.3], [480, 499, 43.4, -85.4], [500, 528, 42.1, -93.5],
  [530, 549, 44.6, -89.8], [550, 567, 46.3, -94.3], [570, 577, 44.4, -100.2],
  [580, 588, 47.5, -100.5], [590, 599, 47.0, -110.0], [600, 629, 40.0, -89.2],
  [630, 658, 38.4, -92.5], [660, 679, 38.5, -98.4], [680, 693, 41.5, -99.8],
  [700, 714, 31.0, -92.0], [716, 729, 34.9, -92.4], [730, 749, 35.6, -97.5],
  [750, 769, 32.9, -96.9], [770, 779, 29.8, -95.4], [780, 789, 29.4, -98.5],
  [790, 799, 32.0, -101.5], [800, 802, 39.74, -104.99], [803, 803, 40.0, -105.27],
  [804, 804, 39.7, -105.9], [805, 805, 40.4, -105.1], [806, 806, 40.4, -104.7],
  [807, 807, 40.6, -103.2], [808, 810, 38.8, -104.8], [811, 811, 37.5, -105.9],
  [812, 812, 38.6, -106.0], [813, 814, 37.3, -107.9], [815, 815, 39.1, -108.6],
  [816, 816, 39.6, -107.3], [820, 831, 43.0, -107.6], [832, 838, 44.4, -114.5],
  [840, 847, 39.3, -111.7], [850, 865, 34.3, -111.7], [870, 884, 34.4, -106.1],
  [889, 898, 39.5, -116.6], [900, 935, 34.6, -118.4], [936, 961, 37.2, -121.9],
  [967, 968, 21.3, -157.8], [969, 969, 13.4, 144.8], [970, 979, 44.0, -120.6],
  [980, 994, 47.4, -120.6], [995, 999, 64.0, -152.0],
];

function miles(lat: number, lon: number): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(lat - ORIGIN.lat);
  const dLon = rad(lon - ORIGIN.lon);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(ORIGIN.lat)) * Math.cos(rad(lat)) * Math.sin(dLon / 2) ** 2;
  return 3959 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function zoneFromZip(zip: string): number | null {
  if (!/^\d{5}(-\d{4})?$/.test(zip.trim())) return null;
  const prefix = Number(zip.trim().slice(0, 3));
  const area = AREAS.find(([lo, hi]) => prefix >= lo && prefix <= hi);
  if (!area) return null;
  const d = miles(area[2], area[3]);
  if (d <= 50) return 1;
  if (d <= 150) return 2;
  if (d <= 300) return 3;
  if (d <= 600) return 4;
  if (d <= 1000) return 5;
  if (d <= 1400) return 6;
  if (d <= 1800) return 7;
  return 8;
}

export type ShippingEstimate = {
  cents: number;
  zone: number | null;
  billedWeightLb: number;
  basis: "free-over-threshold" | "priority-by-weight" | "priority-capped" | "padded-flat-rate" | "fallback-flat";
};

export function estimateShipping(opts: {
  zip?: string | null;
  totalWeightLb: number;
  subtotalCents: number;
  flatRateEligible: boolean;
}): ShippingEstimate {
  const billedWeightLb = Math.max(1, Math.ceil(opts.totalWeightLb));
  const freeOver = Number(process.env.FREE_SHIPPING_THRESHOLD_CENTS || 7500);
  if (opts.subtotalCents >= freeOver)
    return { cents: 0, zone: opts.zip ? zoneFromZip(opts.zip) : null, billedWeightLb, basis: "free-over-threshold" };

  const zone = opts.zip ? zoneFromZip(opts.zip) : null;
  if (!zone) {
    const fallback = Number(
      process.env.SHIPPING_FALLBACK_CENTS || process.env.SHIPPING_STANDARD_CENTS || FALLBACK_CENTS
    );
    return { cents: fallback, zone: null, billedWeightLb, basis: "fallback-flat" };
  }

  let cents: number;
  if (billedWeightLb <= RATES.length) {
    cents = RATES[billedWeightLb - 1][zone - 1];
  } else {
    // Beyond the table: extend at the 19->20 lb increment for the zone.
    const perLb = RATES[19][zone - 1] - RATES[18][zone - 1];
    cents = RATES[19][zone - 1] + perLb * (billedWeightLb - 20);
  }
  let basis: ShippingEstimate["basis"] = "priority-by-weight";

  // Light orders that fit a Padded Flat Rate Envelope never pay more than it.
  if (opts.flatRateEligible && billedWeightLb <= 2 && cents > PADDED_FLAT_RATE_CENTS) {
    cents = PADDED_FLAT_RATE_CENTS;
    basis = "padded-flat-rate";
  }

  // Cap defaults to $19.95. SHIPPING_CAP_CENTS overrides it; set it to
  // 0, "off", or "none" to disable the cap (straight exact rate).
  const capEnv = process.env.SHIPPING_CAP_CENTS?.trim().toLowerCase();
  const cap =
    capEnv === undefined || capEnv === ""
      ? DEFAULT_CAP_CENTS
      : capEnv === "0" || capEnv === "off" || capEnv === "none"
        ? 0
        : Number(capEnv);
  if (Number.isFinite(cap) && cap > 0 && cents > cap) {
    cents = cap;
    basis = "priority-capped";
  }

  return { cents, zone, billedWeightLb, basis };
}

// Light, non-liquid, non-glass items can ship in a padded flat-rate envelope.
export function isFlatRateEligible(title: string, shippingWeightLb: number): boolean {
  if (shippingWeightLb > 1) return false;
  return !/deodorant|hydrosol|micellar|essential oil|oil of oregano|candle|scrub|soak|salt/i.test(title);
}
