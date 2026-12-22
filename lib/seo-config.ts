import { AURA } from '@/lib/aura-config'

export const PRIMARY_KEYWORD = 'Aura Lakeview Village Townhomes' as const

export const SECONDARY_KEYWORDS = [
  PRIMARY_KEYWORD,
  'Aura Lakeview Village',
  'Aura Lakeview Village floor plans',
  'Aura Lakeview Village price',
  'Aura Lakeview Village Caivan',
  'Caivan Lakeview Village townhomes',
  'Lakeview Village townhomes Mississauga',
  'Aura townhomes Mississauga',
  'pre-construction townhomes Mississauga',
  'waterfront townhomes GTA',
  'stacked townhomes Mississauga',
  'townhomes near Long Branch GO',
] as const

export const SEO = {
  primaryKeyword: PRIMARY_KEYWORD,
  productName: PRIMARY_KEYWORD,
  buyingGuidePath: AURA.buyingGuidePath,
  seoTitleHome: `${PRIMARY_KEYWORD} | ${AURA.builderShort} Mississauga`,
  seoTitleAura: `Aura Lakeview Village | Floor Plans, Prices & VIP Access`,
  seoTitleFloorPlans: `Aura Lakeview Village Floor Plans | ${PRIMARY_KEYWORD}`,
  seoTitleFaq: `${PRIMARY_KEYWORD} FAQ | Pricing, Floor Plans & Occupancy`,
  seoTitleBuyingGuide: `Caivan Lakeview Village Buying Guide | Aura Prices & Plans`,
  seoDescriptionHome: `${PRIMARY_KEYWORD} by ${AURA.builder}: ${AURA.productType} in Mississauga's ${AURA.communityAcres}-acre Lakeview Village waterfront community. From the ${AURA.priceFromShort}, occupancy ${AURA.occupancy}. Register for VIP access.`,
  seoDescriptionAura: `Aura Lakeview Village by Caivan: 2-3 bed stacked townhomes, 811-1,183 sq ft, from the High $500s, occupancy 2027, 4 min to Long Branch GO.`,
  seoDescriptionFloorPlans: `Compare ${PRIMARY_KEYWORD} floor plans: Birch, Cedar, Maple, and Oak. ${AURA.beds} bedrooms, ${AURA.sqftDetail}, from ${AURA.priceFromShort}.`,
  seoDescriptionBuyingGuide: `Caivan Lakeview Village buying guide: Aura 2-3 bed stacked townhomes, 811-1,183 sq ft, from the High $500s, occupancy 2027, VIP steps.`,
} as const
