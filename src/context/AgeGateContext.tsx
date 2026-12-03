import React, { createContext, useContext, useState } from 'react';
import {
  AGE_STORAGE_KEY,
  AgeGateStatus,
  canAccessPromotionalContent,
  evaluateAgeChoice,
  readStoredAgeStatus,
} from '../utils/chillersLogic';

interface AgeGateContextValue {
  status: AgeGateStatus;
  isEligible: boolean;
  confirmAge18Plus: () => void;
  rejectUnder18: () => void;
  resetAgeVerification: () => void;
}

const AgeGateContext = createContext<AgeGateContextValue | undefined>(undefined);

export const AgeGateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<AgeGateStatus>(() => {
    if (typeof window === 'undefined') return 'unverified';
    try {
      return readStoredAgeStatus(window.sessionStorage.getItem(AGE_STORAGE_KEY));
    } catch {
      return 'unverified';
    }
  });

  const confirmAge18Plus = () => {
    const next = evaluateAgeChoice('confirm_18');
    setStatus(next);
    try {
      window.sessionStorage.setItem(AGE_STORAGE_KEY, 'eligible');
    } catch {
      // Session storage unavailable; keep eligible state in memory for current visit
    }
  };

  const rejectUnder18 = () => {
    const next = evaluateAgeChoice('under_18');
    setStatus(next);
    try {
      window.sessionStorage.setItem(AGE_STORAGE_KEY, 'under18');
    } catch {
      // Ignore storage error
    }
  };

  const resetAgeVerification = () => {
    setStatus('unverified');
    try {
      window.sessionStorage.removeItem(AGE_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <AgeGateContext.Provider
      value={{
        status,
        isEligible: canAccessPromotionalContent(status),
        confirmAge18Plus,
        rejectUnder18,
        resetAgeVerification,
      }}
    >
      {children}
    </AgeGateContext.Provider>
  );
};

export function useAgeGate(): AgeGateContextValue {
  const context = useContext(AgeGateContext);
  if (!context) {
    throw new Error('useAgeGate must be used within AgeGateProvider');
  }
  return context;
}
