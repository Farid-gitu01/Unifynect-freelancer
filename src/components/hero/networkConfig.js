// Illustrative geographic category markers and connection arcs.
// NOTE: These represent business categories served by Unifynect, NOT real client logos, offices, or partnerships.

export const NETWORK_MARKERS = [
  {
    id: 'europe',
    category: 'Restaurant & Cafe',
    shortLabel: 'Restaurants',
    lat: 50,
    lon: 6,
    cardOffset: { x: 18, y: -38 },
    tier: 'mobile', // shown on mobile, tablet, and desktop
    icon: 'restaurant',
    phase: 0.0,
  },
  {
    id: 'north-america',
    category: 'Startups & Tech',
    shortLabel: 'Startups',
    lat: 40,
    lon: -78,
    cardOffset: { x: -12, y: -44 },
    tier: 'mobile',
    icon: 'startup',
    phase: 1.1,
  },
  {
    id: 'south-asia',
    category: 'Healthcare & Clinic',
    shortLabel: 'Healthcare',
    lat: 21,
    lon: 77,
    cardOffset: { x: 14, y: -36 },
    tier: 'mobile',
    icon: 'healthcare',
    phase: 2.2,
  },
  {
    id: 'south-america',
    category: 'Fitness & Gym',
    shortLabel: 'Fitness',
    lat: -23,
    lon: -46,
    cardOffset: { x: -14, y: 24 },
    tier: 'tablet', // shown on tablet and desktop
    icon: 'fitness',
    phase: 3.1,
  },
  {
    id: 'southern-africa',
    category: 'Business & Corporate',
    shortLabel: 'Business',
    lat: -26,
    lon: 26,
    cardOffset: { x: 14, y: 22 },
    tier: 'tablet',
    icon: 'business',
    phase: 4.0,
  },
  {
    id: 'east-asia',
    category: 'Retail & E-commerce',
    shortLabel: 'Retail',
    lat: 35,
    lon: 137,
    cardOffset: { x: 12, y: -38 },
    tier: 'desktop', // shown on desktop
    icon: 'retail',
    phase: 4.9,
  },
  {
    id: 'oceania',
    category: 'Local Businesses',
    shortLabel: 'Local',
    lat: -31,
    lon: 145,
    cardOffset: { x: 10, y: 22 },
    tier: 'desktop',
    icon: 'local',
    phase: 5.7,
  },
];

// Elegant, non-crowded curved connection pairs between geographic nodes
export const NETWORK_ARCS = [
  { from: 'north-america', to: 'europe', altitude: 0.24, speed: 0.22, tier: 'mobile' },
  { from: 'europe', to: 'south-asia', altitude: 0.22, speed: 0.19, tier: 'mobile' },
  { from: 'north-america', to: 'south-asia', altitude: 0.34, speed: 0.14, tier: 'mobile' },
  { from: 'north-america', to: 'south-america', altitude: 0.22, speed: 0.25, tier: 'tablet' },
  { from: 'europe', to: 'southern-africa', altitude: 0.21, speed: 0.20, tier: 'tablet' },
  { from: 'south-america', to: 'southern-africa', altitude: 0.25, speed: 0.18, tier: 'tablet' },
  { from: 'southern-africa', to: 'south-asia', altitude: 0.20, speed: 0.23, tier: 'desktop' },
  { from: 'south-asia', to: 'east-asia', altitude: 0.19, speed: 0.24, tier: 'desktop' },
  { from: 'east-asia', to: 'oceania', altitude: 0.22, speed: 0.21, tier: 'desktop' },
];

export function isVisibleForTier(itemTier, activeTier) {
  if (activeTier === 'desktop') return true;
  if (activeTier === 'tablet') return itemTier === 'tablet' || itemTier === 'mobile';
  return itemTier === 'mobile';
}

// Initial orientation showcases Europe, Africa, South Asia, South America, and N. America on load
export const INITIAL_VIEW = {
  latDeg: 14,
  lonDeg: 12,
};
