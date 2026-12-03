import { FlavourId } from '../data/chillersData';
import { getFlavourBySlug, normalizeRoutePath } from '../utils/chillersLogic';

export const MOTION_PAUSE_STORAGE_KEY = 'chillers_punch_motion_paused_v1';

export const MOTION_DURATIONS = {
  button: 0.14,
  micro: 0.2,
  component: 0.32,
  flavour: 0.54,
  scene: 0.72,
  page: 0.22,
} as const;

export const MOTION_EASE = {
  snappy: [0.16, 1, 0.3, 1] as const,
  editorial: [0.22, 1, 0.36, 1] as const,
  gentle: [0.37, 0, 0.63, 1] as const,
};

export const MOTION_SPRINGS = {
  pointerTilt: { stiffness: 210, damping: 24, mass: 0.7 },
  canArrive: { stiffness: 185, damping: 22, mass: 0.85 },
  microPress: { stiffness: 420, damping: 30, mass: 0.5 },
} as const;

export const HERO_POINTER_LIMITS = {
  maxX: 12,
  maxY: 8,
  maxRotate: 2.2,
} as const;

export interface MotionPolicyInput {
  prefersReducedMotion: boolean;
  userPaused: boolean;
  isDocumentHidden: boolean;
  inViewport: boolean;
  isTouchDevice: boolean;
}

export interface MotionPolicyState {
  allowAmbient: boolean;
  allowEntrance: boolean;
  allowPointerTilt: boolean;
  allowScrollParallax: boolean;
  allowRouteTransitions: boolean;
  allowFunctionalFeedback: boolean;
  rootMode: 'reduced' | 'paused' | 'active';
  statusLabel: string;
}

/**
 * Pure unified policy resolver distinguishing continuous ambient animations,
 * decorative entrances, pointer parallax, scroll parallax, route transitions,
 * and instant/minimal functional feedback.
 */
export function computeMotionPolicyState(input: MotionPolicyInput): MotionPolicyState {
  const { prefersReducedMotion, userPaused, isDocumentHidden, inViewport, isTouchDevice } = input;

  if (prefersReducedMotion) {
    return {
      allowAmbient: false,
      allowEntrance: false,
      allowPointerTilt: false,
      allowScrollParallax: false,
      allowRouteTransitions: false,
      allowFunctionalFeedback: true,
      rootMode: 'reduced',
      statusLabel: 'Reduced Motion Active',
    };
  }

  if (userPaused) {
    return {
      allowAmbient: false,
      allowEntrance: false,
      allowPointerTilt: false,
      allowScrollParallax: false,
      allowRouteTransitions: false,
      allowFunctionalFeedback: true,
      rootMode: 'paused',
      statusLabel: 'Motion Paused by Visitor',
    };
  }

  return {
    allowAmbient: !isDocumentHidden && inViewport,
    allowEntrance: !isDocumentHidden,
    allowPointerTilt: !isTouchDevice && !isDocumentHidden && inViewport,
    allowScrollParallax: !isTouchDevice && !isDocumentHidden && inViewport,
    allowRouteTransitions: !isDocumentHidden,
    allowFunctionalFeedback: true,
    rootMode: isDocumentHidden ? 'paused' : 'active',
    statusLabel: isDocumentHidden || !inViewport ? 'Background Idle' : 'Live Motion Active',
  };
}

/**
 * Clamps normalized pointer coordinates [-0.5..0.5] into bounded physical offsets
 * without triggering React component re-renders.
 */
export function clampHeroPointerOffset(
  normX: number,
  normY: number
): { x: number; y: number; rotate: number } {
  const clampedX = Math.max(-0.5, Math.min(0.5, normX));
  const clampedY = Math.max(-0.5, Math.min(0.5, normY));

  return {
    x: Number((clampedX * 2 * HERO_POINTER_LIMITS.maxX).toFixed(2)),
    y: Number((clampedY * 2 * HERO_POINTER_LIMITS.maxY).toFixed(2)),
    rotate: Number((clampedX * 2 * HERO_POINTER_LIMITS.maxRotate).toFixed(2)),
  };
}

export interface FlavourMotionProfile {
  enterX: number;
  enterY: number;
  enterRotate: number;
  restRotate: number;
  sweepAccent: string;
  ambientCycleSeconds: number;
  kineticMode: 'sunburst-arc' | 'glacial-shift' | 'horizon-rise' | 'precision-snap';
}

const FLAVOUR_MOTION_PROFILES: Record<FlavourId, FlavourMotionProfile> = {
  'peach-and-mango': {
    enterX: -22,
    enterY: 16,
    enterRotate: -8,
    restRotate: -3,
    sweepAccent: '#38BDF8',
    ambientCycleSeconds: 18,
    kineticMode: 'sunburst-arc',
  },
  'ice-citrus-twist': {
    enterX: 24,
    enterY: -12,
    enterRotate: 8,
    restRotate: 3,
    sweepAccent: '#7CD0F4',
    ambientCycleSeconds: 22,
    kineticMode: 'glacial-shift',
  },
  'mzansi-sunrise': {
    enterX: -16,
    enterY: 22,
    enterRotate: -6,
    restRotate: -2,
    sweepAccent: '#F7C61F',
    ambientCycleSeconds: 16,
    kineticMode: 'horizon-rise',
  },
  'tequila-sunrise-zero': {
    enterX: 18,
    enterY: 8,
    enterRotate: 4,
    restRotate: 0,
    sweepAccent: '#D92038',
    ambientCycleSeconds: 20,
    kineticMode: 'precision-snap',
  },
};

export function getFlavourMotionProfile(flavourId: FlavourId): FlavourMotionProfile {
  return FLAVOUR_MOTION_PROFILES[flavourId];
}

const STATIC_OR_UTILITY_ROUTES = new Set([
  '/contact',
  '/responsible-drinking',
  '/privacy-policy',
]);

/**
 * Only creative brand routes (and valid flavour PDPs) use subtle route transitions.
 * Legal, contact, invalid-product, and 404 routes render directly without transition overhead.
 */
export function shouldAnimateRoute(pathname: string): boolean {
  pathname = normalizeRoutePath(pathname);
  if (STATIC_OR_UTILITY_ROUTES.has(pathname)) return false;
  if (pathname.startsWith('/products/')) {
    const slug = pathname.slice('/products/'.length);
    return Boolean(getFlavourBySlug(slug));
  }
  if (
    pathname === '/' ||
    pathname === '/products' ||
    pathname === '/our-story' ||
    pathname === '/for-the-chillers' ||
    pathname === '/sip-n-chill' ||
    pathname === '/where-to-buy'
  ) {
    return true;
  }
  return false;
}
