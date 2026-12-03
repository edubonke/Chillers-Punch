import { productImageProps } from './productImages';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactMailtoHref,
  canAccessPromotionalContent,
  evaluateAgeChoice,
  filterStockists,
  getAdjacentFlavours,
  getAccessibleForeground,
  getContrastRatio,
  getFlavourBySlug,
  getRouteDocumentTitle,
  getRouteMetadata,
  isPublicComplianceRoute,
  readStoredAgeStatus,
  stepFlavourIndex,
  validateContactSubmission,
  verifyDirectedFlavourTransitions,
} from './chillersLogic';
import { BRAND_CONTACT, PRODUCTS, STOCKIST_CANDIDATES, VERIFIED_STOCKISTS } from '../data/chillersData';
import {
  clampHeroPointerOffset,
  computeMotionPolicyState,
  getFlavourMotionProfile,
  shouldAnimateRoute,
} from '../motion/motionTokens';

test('age affirmation blocks underage users and allows 18+ users', () => {
  assert.equal(evaluateAgeChoice('under_18'), 'under18');
  assert.equal(evaluateAgeChoice('confirm_18'), 'eligible');
  assert.equal(canAccessPromotionalContent('unverified'), false);
  assert.equal(canAccessPromotionalContent('under18'), false);
  assert.equal(canAccessPromotionalContent('eligible'), true);
});

test('stored age status only unlocks when explicitly eligible and compliance routes stay public', () => {
  assert.equal(readStoredAgeStatus(null), 'unverified');
  assert.equal(readStoredAgeStatus('under18'), 'under18');
  assert.equal(readStoredAgeStatus('eligible'), 'eligible');

  assert.equal(isPublicComplianceRoute('/responsible-drinking'), true);
  assert.equal(isPublicComplianceRoute('/privacy-policy'), true);
  assert.equal(isPublicComplianceRoute('/products/peach-and-mango'), false);
  assert.equal(isPublicComplianceRoute('/'), false);
});

test('flavour stepper wraps cleanly and invalid slugs return undefined instead of falling back', () => {
  assert.equal(stepFlavourIndex(0, 1, 4), 1);
  assert.equal(stepFlavourIndex(3, 1, 4), 0);
  assert.equal(stepFlavourIndex(0, -1, 4), 3);

  assert.equal(getFlavourBySlug('ice-citrus-twist')?.name, 'Ice Citrus Twist');
  assert.equal(getFlavourBySlug('unknown-flavour'), undefined);
  assert.equal(getFlavourBySlug(undefined), undefined);
  assert.equal(getFlavourBySlug(''), undefined);

  const adjacent = getAdjacentFlavours('peach-and-mango');
  assert.equal(adjacent.previous.slug, 'tequila-sunrise-zero');
  assert.equal(adjacent.next.slug, 'ice-citrus-twist');
});

test('stockist filtering supports region, channel, and empty state', () => {
  const botswana = filterStockists(STOCKIST_CANDIDATES, {
    region: 'Botswana',
    channel: 'All Channels',
    query: '',
  });
  assert.ok(botswana.length >= 4);
  assert.ok(botswana.every((item) => item.countries.includes('Botswana')));

  const none = filterStockists(STOCKIST_CANDIDATES, {
    region: 'All Regions',
    channel: 'All Channels',
    query: 'Nonexistent Retail Chain XYZ',
  });
  assert.equal(none.length, 0);
});

test('contact validation enforces required fields and builds direct mailto draft href', () => {
  const invalid = validateContactSubmission({
    name: 'A',
    email: 'not-an-email',
    topic: '',
    message: 'hi',
    popiaConsent: false,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.topic);
  assert.ok(invalid.errors.message);
  assert.ok(invalid.errors.popiaConsent);

  const validInput = {
    name: 'Thabo Mokoena',
    email: 'thabo@example.co.za',
    topic: 'Stockist & Trade Inquiry',
    message: 'We would like to carry Chillers Punch in our regional bottle store.',
    popiaConsent: true,
  };
  const valid = validateContactSubmission(validInput);
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});

  const mailtoHref = buildContactMailtoHref(validInput, BRAND_CONTACT.email);
  assert.ok(mailtoHref.startsWith(`mailto:${BRAND_CONTACT.email}?subject=`));
  assert.ok(mailtoHref.includes(encodeURIComponent('[Chillers Punch] Stockist & Trade Inquiry')));
  assert.ok(mailtoHref.includes(encodeURIComponent('Reply Email: thabo@example.co.za')));
});

test('WCAG contrast selection guarantees >= 4.5:1 text contrast and >= 3.0:1 focus indicator contrast', () => {
  for (const product of PRODUCTS) {
    const fg = getAccessibleForeground(product.theme.bg);
    const ratio = getContrastRatio(fg, product.theme.bg);
    assert.ok(
      ratio >= 4.5,
      `Expected contrast >= 4.5 for ${product.name} (${fg} on ${product.theme.bg}), got ${ratio.toFixed(2)}`
    );
  }

  const iceAccentOnBlue = getContrastRatio('#B3E8FF', '#135796');
  assert.ok(
    iceAccentOnBlue >= 4.5,
    `Expected >= 4.5 for #B3E8FF on #135796, got ${iceAccentOnBlue.toFixed(2)}`
  );

  // Light surfaces use #0B0B0D focus indicator
  for (const lightSurface of ['#FFFFFF', '#F7F6F2', '#FFF6ED', '#F0F8FF', '#EAECEF', '#E8561A']) {
    const ratio = getContrastRatio('#0B0B0D', lightSurface);
    assert.ok(
      ratio >= 3.0,
      `Expected light focus indicator contrast >= 3.0 on ${lightSurface}, got ${ratio.toFixed(2)}`
    );
  }

  // Dark surfaces use #F7C61F focus indicator
  for (const darkSurface of ['#0B0B0D', '#131317', '#0D1B4C', '#135796', '#C81D34']) {
    const ratio = getContrastRatio('#F7C61F', darkSurface);
    assert.ok(
      ratio >= 3.0,
      `Expected dark focus indicator contrast >= 3.0 on ${darkSurface}, got ${ratio.toFixed(2)}`
    );
  }
});

test('route document titles resolve accurately including product-not-found and 404 routes', () => {
  assert.match(getRouteDocumentTitle('/'), /Chillers Punch/);
  assert.equal(getRouteDocumentTitle('/products'), 'Products — Chillers Punch');
  assert.equal(
    getRouteDocumentTitle('/products/tequila-sunrise-zero'),
    'Tequila Sunrise Zero Alcohol — Chillers Punch'
  );
  assert.equal(
    getRouteDocumentTitle('/products/non-existent-flavour'),
    'Product Not Found — Chillers Punch'
  );
  assert.equal(getRouteDocumentTitle('/where-to-buy'), 'Where to Buy — Chillers Punch');
  assert.equal(getRouteDocumentTitle('/privacy-policy'), 'Privacy Policy (POPIA) — Chillers Punch');
  assert.equal(getRouteDocumentTitle('/unknown-page-404'), 'Page Not Found (404) — Chillers Punch');
});

test('motion policy pauses ambient motion on reduced-motion, user pause, hidden tab, or offscreen', () => {
  const active = computeMotionPolicyState({
    prefersReducedMotion: false,
    userPaused: false,
    isDocumentHidden: false,
    inViewport: true,
    isTouchDevice: false,
  });
  assert.equal(active.allowAmbient, true);
  assert.equal(active.allowPointerTilt, true);
  assert.equal(active.rootMode, 'active');

  const reduced = computeMotionPolicyState({
    prefersReducedMotion: true,
    userPaused: false,
    isDocumentHidden: false,
    inViewport: true,
    isTouchDevice: false,
  });
  assert.equal(reduced.allowAmbient, false);
  assert.equal(reduced.allowEntrance, false);
  assert.equal(reduced.allowPointerTilt, false);
  assert.equal(reduced.rootMode, 'reduced');

  const userPaused = computeMotionPolicyState({
    prefersReducedMotion: false,
    userPaused: true,
    isDocumentHidden: false,
    inViewport: true,
    isTouchDevice: false,
  });
  assert.equal(userPaused.allowAmbient, false);
  assert.equal(userPaused.allowPointerTilt, false);
  assert.equal(userPaused.rootMode, 'paused');

  const hiddenTab = computeMotionPolicyState({
    prefersReducedMotion: false,
    userPaused: false,
    isDocumentHidden: true,
    inViewport: true,
    isTouchDevice: false,
  });
  assert.equal(hiddenTab.allowAmbient, false);

  const offscreen = computeMotionPolicyState({
    prefersReducedMotion: false,
    userPaused: false,
    isDocumentHidden: false,
    inViewport: false,
    isTouchDevice: false,
  });
  assert.equal(offscreen.allowAmbient, false);

  const touch = computeMotionPolicyState({
    prefersReducedMotion: false,
    userPaused: false,
    isDocumentHidden: false,
    inViewport: true,
    isTouchDevice: true,
  });
  assert.equal(touch.allowAmbient, true);
  assert.equal(touch.allowPointerTilt, false);
});

test('hero pointer offsets clamp safely and each flavour has a distinct motion profile', () => {
  assert.deepEqual(clampHeroPointerOffset(0, 0), { x: 0, y: 0, rotate: 0 });
  assert.deepEqual(clampHeroPointerOffset(5, -5), { x: 12, y: -8, rotate: 2.2 });

  const profiles = PRODUCTS.map((item) => getFlavourMotionProfile(item.id));
  const modes = new Set(profiles.map((p) => p.kineticMode));
  assert.equal(modes.size, 4);
});

test('route transition filter animates brand routes while keeping legal, contact, invalid-slug, and 404 static', () => {
  assert.equal(shouldAnimateRoute('/'), true);
  assert.equal(shouldAnimateRoute('/products'), true);
  assert.equal(shouldAnimateRoute('/products/mzansi-sunrise'), true);
  assert.equal(shouldAnimateRoute('/our-story'), true);
  assert.equal(shouldAnimateRoute('/contact'), false);
  assert.equal(shouldAnimateRoute('/responsible-drinking'), false);
  assert.equal(shouldAnimateRoute('/privacy-policy'), false);
  assert.equal(shouldAnimateRoute('/products/does-not-exist'), false);
  assert.equal(shouldAnimateRoute('/non-existent-route'), false);
});

test('all 12 directed flavour transitions preserve >= 4.5:1 paired foreground/background contrast (M01)', () => {
  const results = verifyDirectedFlavourTransitions();
  assert.equal(results.length, 12);
  for (const transition of results) {
    assert.ok(
      transition.isSafePairedTransition,
      `Expected contrast >= 4.5 for ${transition.fromId} -> ${transition.toId}, got ${transition.pairedRatio.toFixed(2)}`
    );
  }
});

test('unified motion policy disables entrance, ambient, parallax, and route transitions when user paused while keeping functional feedback (M06)', () => {
  const paused = computeMotionPolicyState({
    prefersReducedMotion: false,
    userPaused: true,
    isDocumentHidden: false,
    inViewport: true,
    isTouchDevice: false,
  });
  assert.equal(paused.allowAmbient, false);
  assert.equal(paused.allowEntrance, false);
  assert.equal(paused.allowPointerTilt, false);
  assert.equal(paused.allowScrollParallax, false);
  assert.equal(paused.allowRouteTransitions, false);
  assert.equal(paused.allowFunctionalFeedback, true);
});



test('public directory only exposes individually supported listings', () => {
  assert.ok(STOCKIST_CANDIDATES.length > VERIFIED_STOCKISTS.length);
  assert.ok(VERIFIED_STOCKISTS.every(p => p.verifiedOnOfficialSite));
  assert.deepEqual(VERIFIED_STOCKISTS.map(p => p.id), ['boxer']);
  assert.deepEqual(VERIFIED_STOCKISTS[0].countries, ['South Africa']);
});

test('route metadata distinguishes every product, missing routes and contact', () => {
  const entries = PRODUCTS.map(p => getRouteMetadata(`/products/${p.slug}`));
  assert.equal(new Set(entries.map(p => p.title)).size, 4);
  assert.equal(new Set(entries.map(p => p.image)).size, 4);
  assert.ok(entries.every(p => p.known));
  assert.equal(getRouteMetadata('/products/unknown').known, false);
  assert.equal(getRouteMetadata('/unknown').known, false);
  assert.equal(getRouteMetadata('/contact').known, true);
});

test('hidden and offscreen contexts stop scroll parallax', () => {
  const base = { prefersReducedMotion: false, userPaused: false, isDocumentHidden: false, inViewport: true, isTouchDevice: false };
  assert.equal(computeMotionPolicyState({...base, inViewport: false}).allowScrollParallax, false);
  assert.equal(computeMotionPolicyState({...base, isDocumentHidden: true}).rootMode, 'paused');
});

test('contact validation rejects oversized and multiline header fields', () => {
  const result = validateContactSubmission({name: 'Example\nName', email: 'test@example.org', topic: 'Hello\nBcc: test', message: 'x'.repeat(1201), popiaConsent: true});
  assert.equal(result.valid, false);
  assert.ok(result.errors.name && result.errors.topic && result.errors.message);
});


test('responsive product asset references preserve originals and expected dimensions', () => {
  for (const product of PRODUCTS) {
    const props = productImageProps(product, '200px');
    assert.equal(props.src, product.image);
    assert.match(props.srcSet ?? '', /240w.*360w.*600w/);
    assert.equal(props.width, 600);
    assert.ok((props.height ?? 0) > 900);
  }
});

test('stored rejection persists and malformed age status cannot unlock the website', () => {
  assert.equal(canAccessPromotionalContent(readStoredAgeStatus('under18')), false);
  assert.equal(readStoredAgeStatus('invalid-value'), 'unverified');
  assert.equal(canAccessPromotionalContent(readStoredAgeStatus('invalid-value')), false);
});

test('route metadata and legal-route eligibility match case-insensitive and trailing-slash URLs', () => {
  assert.equal(isPublicComplianceRoute('/Privacy-Policy/'), true);
  assert.equal(isPublicComplianceRoute('/Responsible-Drinking/'), true);
  assert.equal(isPublicComplianceRoute('/privacy-policy/extra'), false);
  assert.deepEqual(getRouteMetadata('/PRODUCTS/'), getRouteMetadata('/products'));
  assert.deepEqual(getRouteMetadata('/Products/ICE-CITRUS-TWIST/'), getRouteMetadata('/products/ice-citrus-twist'));
  assert.equal(getFlavourBySlug('ICE-CITRUS-TWIST')?.slug, 'ice-citrus-twist');
  assert.equal(shouldAnimateRoute('/Our-Story/'), true);
  assert.equal(shouldAnimateRoute('/Privacy-Policy/'), false);
  assert.equal(getRouteDocumentTitle('/products/unknown/extra'), getRouteDocumentTitle('/unknown')); 
});

test('email draft encodes reserved characters, normalises line endings and tolerates truncated Unicode', () => {
  const input = {name: 'QA & Co', email: 'qa@example.invalid', topic: 'Trade & Stock?', message: 'Line one\nLine two 😄\ud800 &bcc=not-a-header', popiaConsent: true};
  const url = new URL(buildContactMailtoHref(input, BRAND_CONTACT.email));
  assert.equal(url.searchParams.get('subject'), '[Chillers Punch] Trade & Stock?');
  assert.equal(url.searchParams.get('bcc'), null);
  assert.ok(url.searchParams.get('body')?.includes('Line one\r\nLine two 😄\uFFFD &bcc=not-a-header'));
});

test('contact validation rejects embedded header control characters', () => {
  const input = {name: 'QA\u0000Test', email: 'qa\u007f@example.invalid', topic: 'Trade\tRequest', message: 'This is a local test only.', popiaConsent: true};
  const result = validateContactSubmission(input);
  assert.equal(result.valid, false);
  assert.ok(result.errors.name && result.errors.email && result.errors.topic);
});
