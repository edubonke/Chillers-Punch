import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  MOTION_PAUSE_STORAGE_KEY,
  MotionPolicyState,
  computeMotionPolicyState,
} from '../motion/motionTokens';

interface MotionPreferenceContextValue {
  prefersReducedMotion: boolean;
  userPaused: boolean;
  isDocumentHidden: boolean;
  isTouchDevice: boolean;
  rootMode: 'reduced' | 'paused' | 'active';
  policy: MotionPolicyState;
  toggleUserPaused: () => void;
  setUserPaused: (paused: boolean) => void;
  getPolicyForViewport: (inViewport: boolean) => MotionPolicyState;
}

const MotionPreferenceContext = createContext<MotionPreferenceContextValue | undefined>(undefined);

function readInitialPaused(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(MOTION_PAUSE_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export const MotionPreferenceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  });

  const [isDocumentHidden, setIsDocumentHidden] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.hidden;
  });

  const [userPaused, setUserPausedState] = useState<boolean>(readInitialPaused);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const touchQuery = window.matchMedia('(hover: none) and (pointer: coarse)');

    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    const handleTouchChange = (event: MediaQueryListEvent) => {
      setIsTouchDevice(event.matches);
    };

    motionQuery.addEventListener('change', handleMotionChange);
    touchQuery.addEventListener('change', handleTouchChange);

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange);
      touchQuery.removeEventListener('change', handleTouchChange);
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => {
      setIsDocumentHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const setUserPaused = useCallback((paused: boolean) => {
    setUserPausedState(paused);
    try {
      if (paused) {
        window.sessionStorage.setItem(MOTION_PAUSE_STORAGE_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(MOTION_PAUSE_STORAGE_KEY);
      }
    } catch {
      // Ignore storage availability limits
    }
  }, []);

  const toggleUserPaused = useCallback(() => {
    setUserPausedState((prev) => {
      const next = !prev;
      try {
        if (next) {
          window.sessionStorage.setItem(MOTION_PAUSE_STORAGE_KEY, 'true');
        } else {
          window.sessionStorage.removeItem(MOTION_PAUSE_STORAGE_KEY);
        }
      } catch {
        // Ignore storage availability limits
      }
      return next;
    });
  }, []);

  const globalPolicy = computeMotionPolicyState({
    prefersReducedMotion,
    userPaused,
    isDocumentHidden,
    inViewport: true,
    isTouchDevice,
  });

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.motionState = globalPolicy.rootMode;
  }, [globalPolicy.rootMode]);

  const getPolicyForViewport = useCallback(
    (inViewport: boolean) =>
      computeMotionPolicyState({
        prefersReducedMotion,
        userPaused,
        isDocumentHidden,
        inViewport,
        isTouchDevice,
      }),
    [prefersReducedMotion, userPaused, isDocumentHidden, isTouchDevice]
  );

  return (
    <MotionPreferenceContext.Provider
      value={{
        prefersReducedMotion,
        userPaused,
        isDocumentHidden,
        isTouchDevice,
        rootMode: globalPolicy.rootMode,
        policy: globalPolicy,
        toggleUserPaused,
        setUserPaused,
        getPolicyForViewport,
      }}
    >
      <MotionConfig reducedMotion={prefersReducedMotion || userPaused ? 'always' : 'user'}>
        {children}
      </MotionConfig>
    </MotionPreferenceContext.Provider>
  );
};

export function useMotionPreference(): MotionPreferenceContextValue {
  const context = useContext(MotionPreferenceContext);
  if (!context) {
    throw new Error('useMotionPreference must be used within MotionPreferenceProvider');
  }
  return context;
}
