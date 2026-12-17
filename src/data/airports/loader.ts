export interface AirportPackage {
  id: string;
  name: string;
  price: string;
  price_numeric: number;
  monthly_equivalent: number | null;
  currency: string;
  billing_type: '月付' | '年付' | '不限时' | string;
  traffic: string;
  traffic_gb: number | null;
  multiplier?: string;
  traffic_period: string;
  device_limit: string;
  route_info: string;
  notes: string;
  source: string;
  last_verified: string;
  recommended: boolean;
  status: 'active' | 'inactive';
}

export interface AirportBrand {
  slug: string;
  archive_code: string;
  name: string;
  logo: string;
  tagline: string;
  description: string;
  official_url: string;
  register_url: string;
  promo_code: string;
  pricing: string;
  packages: AirportPackage[];
  traffic: string;
  traffic_period: string;
  billing_type: string[];
  route_type: string[];
  regions_verified: string[];
  protocols: string[];
  clients: string[];
  ip_type: string[];
  advantages: string[];
  limitations: string[];
  target_audience: string[];
  source: string;
  verification_status: string;
  last_verified: string;
  updated_at: string;
  display_order: number;
  promotion_status: string;
  promotion_note: string;
  ranking_reason: string;
  cta_enabled: boolean;
}

export interface FlattenedPackage extends AirportPackage {
  brandSlug: string;
  brandName: string;
  brandCode: string;
  promoCode: string;
  registerUrl: string;
  unitPricePerGb: number | null;
  verificationStatus: string;
}

const modules = import.meta.glob<{ default: AirportBrand }>('./*.json', { eager: true });

export function getAllAirports(): AirportBrand[] {
  return Object.values(modules)
    .map((m) => m.default)
    .sort((a, b) => a.display_order - b.display_order);
}

export function getAirportBySlug(slug: string): AirportBrand | undefined {
  return getAllAirports().find((a) => a.slug === slug);
}

export function calcUnitPricePerGb(pkg: AirportPackage): number | null {
  if (!pkg.traffic_gb || pkg.traffic_gb <= 0) return null;
  if (pkg.billing_type === '年付' && pkg.monthly_equivalent) {
    return Number((pkg.monthly_equivalent / pkg.traffic_gb).toFixed(3));
  }
  return Number((pkg.price_numeric / pkg.traffic_gb).toFixed(3));
}

export function getAllPackages(): FlattenedPackage[] {
  const list: FlattenedPackage[] = [];
  for (const b of getAllAirports()) {
    for (const p of b.packages) {
      list.push({
        ...p,
        brandSlug: b.slug,
        brandName: b.name,
        brandCode: b.archive_code,
        promoCode: b.promo_code,
        registerUrl: b.register_url,
        unitPricePerGb: calcUnitPricePerGb(p),
        verificationStatus: b.verification_status,
      });
    }
  }
  return list;
}

export function getLowestMonthlyPrice(brand: AirportBrand): number | null {
  const nums = brand.packages
    .filter((p) => p.billing_type === '月付')
    .map((p) => p.price_numeric);
  return nums.length ? Math.min(...nums) : null;
}

export function getLowestUnitPrice(brand: AirportBrand): number | null {
  const nums = brand.packages
    .map((p) => calcUnitPricePerGb(p))
    .filter((n): n is number => n !== null);
  return nums.length ? Math.min(...nums) : null;
}

export function getMaxMonthlyTrafficGb(brand: AirportBrand): number {
  const nums = brand.packages
    .filter((p) => p.billing_type === '月付' && p.traffic_gb !== null)
    .map((p) => p.traffic_gb as number);
  return nums.length ? Math.max(...nums) : 0;
}

export function getDataCompletenessScore(brand: AirportBrand): number {
  let score = 0;
  if (brand.packages.length > 0) score += 25;
  if (brand.promo_code) score += 15;
  if (brand.official_url) score += 15;
  if (!brand.route_type.every((r) => r.includes('待核验'))) score += 15;
  if (!brand.ip_type.every((r) => r.includes('待核验'))) score += 15;
  if (brand.regions_verified.length > 0) score += 15;
  return score;
}
