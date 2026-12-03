import { FlavourId, PRODUCTS, ProductSpec, StockistPartner } from '../data/chillersData';

export type AgeGateStatus = 'unverified' | 'eligible' | 'under18';

export const AGE_STORAGE_KEY = 'chillers_punch_age_affirmation_v1';

export function evaluateAgeChoice(choice: 'confirm_18' | 'under_18'): AgeGateStatus {
  return choice === 'confirm_18' ? 'eligible' : 'under18';
}

export function canAccessPromotionalContent(status: AgeGateStatus): boolean {
  return status === 'eligible';
}

export function readStoredAgeStatus(rawValue: string | null): AgeGateStatus {
  if (rawValue === 'eligible' || rawValue === 'under18') return rawValue;
  return 'unverified';
}

/** Align static path lookups with React Router's default case-insensitive, trailing-slash-tolerant matching. */
export function normalizeRoutePath(pathname: string): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  return path.toLowerCase();
}

export function isPublicComplianceRoute(pathname: string): boolean {
  const path = normalizeRoutePath(pathname);
  return path === '/responsible-drinking' || path === '/privacy-policy';
}

export function stepFlavourIndex(currentIndex: number, direction: 1 | -1, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + direction + total) % total;
}

export function getFlavourBySlug(slug: string | undefined): ProductSpec | undefined {
  if (!slug) return undefined;
  return PRODUCTS.find((product) => product.slug === slug.toLowerCase());
}

export function getAdjacentFlavours(slug: FlavourId): {
  previous: ProductSpec;
  current: ProductSpec;
  next: ProductSpec;
} {
  const index = Math.max(
    0,
    PRODUCTS.findIndex((item) => item.slug === slug)
  );
  const prevIndex = stepFlavourIndex(index, -1, PRODUCTS.length);
  const nextIndex = stepFlavourIndex(index, 1, PRODUCTS.length);
  return {
    previous: PRODUCTS[prevIndex],
    current: PRODUCTS[index],
    next: PRODUCTS[nextIndex],
  };
}

export interface StockistFilterOptions {
  region: string;
  channel: string;
  query: string;
}

export function filterStockists(
  stockists: StockistPartner[],
  options: StockistFilterOptions
): StockistPartner[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  return stockists.filter((item) => {
    const matchesRegion =
      options.region === 'All Regions' || item.countries.includes(options.region);
    const matchesChannel =
      options.channel === 'All Channels' || item.channel === options.channel;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.countries.some((country) => country.toLowerCase().includes(normalizedQuery)) ||
      item.channel.toLowerCase().includes(normalizedQuery);

    return matchesRegion && matchesChannel && matchesQuery;
  });
}

export interface ContactFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
  popiaConsent: boolean;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HEADER_CONTROL_PATTERN = /[\x00-\x1f\x7f]/;
// Avoid encodeURIComponent throwing for a lone UTF-16 surrogate (e.g. a truncated pasted emoji).
function safeUriText(value: string): string {
  return encodeURIComponent(value.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, '\uFFFD'));
}

export function validateContactSubmission(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (input.name.trim().length > 100 || HEADER_CONTROL_PATTERN.test(input.name)) {
    errors.name = 'Enter a single-line name of at most 100 characters.';
  } else if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (input.email.trim().length > 254 || HEADER_CONTROL_PATTERN.test(input.email) || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.topic.trim().length > 100 || HEADER_CONTROL_PATTERN.test(input.topic)) {
    errors.topic = 'Select a valid inquiry topic.';
  } else if (!input.topic.trim()) {
    errors.topic = 'Please select an inquiry topic.';
  }
  if (input.message.trim().length > 1200) {
    errors.message = 'Please keep your message to 1,200 characters for email draft compatibility.';
  } else if (input.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }
  if (!input.popiaConsent) {
    errors.popiaConsent =
      'Please confirm POPIA consent so we can respond to your inquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildContactMailtoHref(input: ContactFormInput, recipient: string): string {
  const subject = `[Chillers Punch] ${input.topic.trim()}`;
  const body = [
    `Name: ${input.name.trim()}`,
    `Reply Email: ${input.email.trim()}`,
    `Topic: ${input.topic.trim()}`,
    `POPIA Consent Confirmed: ${input.popiaConsent ? 'Yes' : 'No'}`,
    '',
    input.message.trim(),
  ].join('\n').replace(/\r\n|\r|\n/g, '\r\n');

  return `mailto:${recipient}?subject=${safeUriText(subject)}&body=${safeUriText(body)}`;
}

function parseHexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : clean;
  const int = Number.parseInt(full, 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

function channelLuminance(channel255: number): number {
  const srgb = channel255 / 255;
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
}

export function getRelativeLuminance(hex: string): number {
  const [r, g, b] = parseHexToRgb(hex);
  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Picks `#0B0B0D` or `#FFFFFF` whichever yields higher WCAG contrast on the flavour background.
 * Guarantees >= 4.5:1 across all four Chillers Punch product palettes.
 */
export function getAccessibleForeground(bgHex: string): '#0B0B0D' | '#FFFFFF' {
  const darkRatio = getContrastRatio('#0B0B0D', bgHex);
  const lightRatio = getContrastRatio('#FFFFFF', bgHex);
  return darkRatio >= lightRatio ? '#0B0B0D' : '#FFFFFF';
}

export function getRouteDocumentTitle(pathname: string): string {
  pathname = normalizeRoutePath(pathname);
  const base = 'Chillers Punch';
  if (pathname === '/') {
    return `${base} — The Chillers Universe | South African Spirit Coolers`;
  }
  if (pathname === '/products') {
    return `Products — ${base}`;
  }
  if (/^\/products\/[^/]+$/.test(pathname)) {
    const slug = pathname.slice('/products/'.length);
    const matched = getFlavourBySlug(slug);
    return matched ? `${matched.name} — ${base}` : `Product Not Found — ${base}`;
  }
  if (pathname === '/our-story') return `Our Story — ${base}`;
  if (pathname === '/for-the-chillers') return `For the Chillers — ${base}`;
  if (pathname === '/sip-n-chill') return `Sip N' Chill — ${base}`;
  if (pathname === '/where-to-buy') return `Where to Buy — ${base}`;
  if (pathname === '/contact') return `Hit Us Up — ${base}`;
  if (pathname === '/responsible-drinking') return `Responsible Drinking (18+) — ${base}`;
  if (pathname === '/privacy-policy') return `Privacy Policy (POPIA) — ${base}`;
  return `Page Not Found (404) — ${base}`;
}

export interface DirectedTransitionContrastCheck {
  fromId: FlavourId;
  toId: FlavourId;
  pairedRatio: number;
  isSafePairedTransition: boolean;
}

/**
 * Verifies all 12 directed transitions between the 4 flavours maintain >= 4.5:1 contrast
 * when background and foreground update together cleanly.
 */
export function verifyDirectedFlavourTransitions(): DirectedTransitionContrastCheck[] {
  const results: DirectedTransitionContrastCheck[] = [];
  for (const fromProduct of PRODUCTS) {
    for (const toProduct of PRODUCTS) {
      if (fromProduct.id === toProduct.id) continue;
      const toFg = getAccessibleForeground(toProduct.theme.bg);
      const pairedRatio = getContrastRatio(toFg, toProduct.theme.bg);
      results.push({
        fromId: fromProduct.id,
        toId: toProduct.id,
        pairedRatio,
        isSafePairedTransition: pairedRatio >= 4.5,
      });
    }
  }
  return results;
}




export function getRouteMetadata(pathname: string): {
  title: string; description: string; image: string; known: boolean;
} {
  pathname = normalizeRoutePath(pathname);
  const title = getRouteDocumentTitle(pathname);
  const product = /^\/products\/[^/]+$/.test(pathname) ? getFlavourBySlug(pathname.slice(10)) : undefined;
  const descriptions: Record<string, string> = {
    '/': 'Explore the Chillers Punch range, brand story and responsible drinking information.',
    '/products': 'Explore the Chillers Punch spirit cooler and zero-alcohol product range.',
    '/our-story': 'Discover the Chillers Punch brand story and its South African roots.',
    '/for-the-chillers': 'Explore Chillers Punch community milestones and campaigns.',
    '/sip-n-chill': 'Discover the Podcast and Chill feature and related media.',
    '/where-to-buy': 'Find published distribution information and check the official stockist directory.',
    '/contact': 'Prepare an inquiry to the Chillers Punch team using your email application.',
    '/responsible-drinking': 'Read age affirmation and responsible drinking information.',
    '/privacy-policy': 'Learn how this website concept uses browser storage and external services.',
  };
  const known = Boolean(product || Object.prototype.hasOwnProperty.call(descriptions, pathname));
  return { title, description: product ? `${product.name} — ${product.category}. Explore product information.` : descriptions[pathname] ?? 'The requested page or product could not be found.', image: product?.image ?? '/assets/official/logo-alt.webp', known };
}
