import React, { useEffect, useRef } from 'react';
import { motion, useAnimate } from 'motion/react';
import { Pause, Play } from 'lucide-react';
import { useMotionPreference } from '../context/MotionPreferenceContext';
import { MOTION_DURATIONS, MOTION_EASE, shouldAnimateRoute } from '../motion/motionTokens';

interface MotionToggleButtonProps {
  surface?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const MotionToggleButton: React.FC<MotionToggleButtonProps> = ({
  surface = 'light',
  compact = false,
  className = '',
}) => {
  const { prefersReducedMotion, userPaused, toggleUserPaused } = useMotionPreference();

  const isPausedState = prefersReducedMotion || userPaused;

  const surfaceClasses =
    surface === 'dark'
      ? 'border-white/30 bg-transparent text-white hover:bg-white hover:text-[#0b0b0d]'
      : 'border-[#0b0b0d]/25 bg-white text-[#0b0b0d] hover:bg-[#0b0b0d] hover:text-white';

  const label = prefersReducedMotion
    ? compact
      ? 'Reduced'
      : 'Reduced Motion'
    : userPaused
      ? compact
        ? 'Resume'
        : 'Resume Motion'
      : compact
        ? 'Pause'
        : 'Pause Motion';

  return (
    <button
      type="button"
      onClick={toggleUserPaused}
      disabled={prefersReducedMotion}
      aria-pressed={isPausedState}
      aria-label={compact ? (prefersReducedMotion ? 'Reduced Motion — system preference' : userPaused ? 'Resume Motion' : 'Pause Motion') : label}
      title={prefersReducedMotion ? 'Continuous animations disabled by system reduced-motion preference' : undefined}
      data-motion-toggle="true"
      className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 border px-3 py-2 text-xs font-bold tracking-wide uppercase whitespace-nowrap transition-colors duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 ${surfaceClasses} ${className}`}
    >
      {isPausedState ? (
        <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
};

interface KineticHeadlineProps {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}

/**
 * Accessible kinetic heading reveal without overflow-hidden clipping.
 * Essential text starts immediately legible (opacity: 1) and settles gently when entrance motion is active.
 */
export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  as = 'h2',
  id,
  className = '',
  delay = 0,
  children,
}) => {
  const { policy } = useMotionPreference();
  const allowMotion = policy.allowEntrance;
  const Tag = motion[as];

  return (
    <Tag
      id={id}
      tabIndex={-1}
      initial={allowMotion ? { y: 10, opacity: 1 } : false}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: allowMotion ? MOTION_DURATIONS.component : 0,
        delay: allowMotion ? delay : 0,
        ease: MOTION_EASE.snappy,
      }}
      className={className}
    >
      {children}
    </Tag>
  );
};

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}

/**
 * Non-blocking editorial entrance wrapper. Never hides readable content at opacity 0.
 */
export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  className = '',
  delay = 0,
  distance = 12,
}) => {
  const { policy } = useMotionPreference();
  const allowMotion = policy.allowEntrance;

  return (
    <motion.div
      initial={allowMotion ? { y: distance, opacity: 1 } : false}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: allowMotion ? MOTION_DURATIONS.component : 0,
        delay: allowMotion ? delay : 0,
        ease: MOTION_EASE.editorial,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MotionPageShellProps {
  pathname: string;
  children: React.ReactNode;
}

/**
 * Structurally stable route transition shell. Never unmounts or remounts children when
 * visitor motion preferences change, preserving form inputs, filters, focus, and scroll position.
 */
export const MotionPageShell: React.FC<MotionPageShellProps> = ({ pathname, children }) => {
  const { policy } = useMotionPreference();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const prevPathRef = useRef(pathname);
  const animateRoute = shouldAnimateRoute(pathname) && policy.allowRouteTransitions;

  useEffect(() => {
    const isRouteNavigation = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;

    if (!scope.current) return;
    if (!animateRoute) {
      scope.current.style.transform = '';
      scope.current.style.opacity = '1';
      return;
    }
    if (!isRouteNavigation) return;

    const controls = animate(
      scope.current,
      { y: [8, 0], opacity: [0.96, 1] },
      { duration: MOTION_DURATIONS.page, ease: MOTION_EASE.snappy }
    );
    return () => {
      controls.stop();
      if (scope.current) {
        scope.current.style.transform = '';
        scope.current.style.opacity = '1';
      }
    };
  }, [pathname, animateRoute, animate, scope]);

  return (
    <motion.div
      ref={scope}
      data-route-transition={animateRoute ? 'animated' : 'static'}
    >
      {children}
    </motion.div>
  );
};
