import React, { createContext, useContext, useEffect, useState } from 'react';
import { FlavourId, PRODUCTS, ProductSpec } from '../data/chillersData';
import { stepFlavourIndex } from '../utils/chillersLogic';

interface FlavourThemeContextValue {
  activeFlavour: ProductSpec;
  activeIndex: number;
  announcement: string;
  selectFlavour: (id: FlavourId) => void;
  nextFlavour: () => void;
  prevFlavour: () => void;
}

const FlavourThemeContext = createContext<FlavourThemeContextValue | undefined>(undefined);

export const FlavourThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [announcement, setAnnouncement] = useState<string>('');

  const activeFlavour = PRODUCTS[activeIndex];

  useEffect(() => {
    document.documentElement.setAttribute('data-flavour', activeFlavour.id);
  }, [activeFlavour.id]);

  const announceSelection = (product: ProductSpec) => {
    setAnnouncement(
      `${product.name} selected. ${product.category}, ${product.volume}, ${product.abv}.`
    );
  };

  const selectFlavour = (id: FlavourId) => {
    const idx = PRODUCTS.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setActiveIndex(idx);
      announceSelection(PRODUCTS[idx]);
    }
  };

  const nextFlavour = () => {
    const nextIdx = stepFlavourIndex(activeIndex, 1, PRODUCTS.length);
    setActiveIndex(nextIdx);
    announceSelection(PRODUCTS[nextIdx]);
  };

  const prevFlavour = () => {
    const prevIdx = stepFlavourIndex(activeIndex, -1, PRODUCTS.length);
    setActiveIndex(prevIdx);
    announceSelection(PRODUCTS[prevIdx]);
  };

  return (
    <FlavourThemeContext.Provider
      value={{
        activeFlavour,
        activeIndex,
        announcement,
        selectFlavour,
        nextFlavour,
        prevFlavour,
      }}
    >
      {children}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </FlavourThemeContext.Provider>
  );
};

export function useFlavourTheme(): FlavourThemeContextValue {
  const context = useContext(FlavourThemeContext);
  if (!context) {
    throw new Error('useFlavourTheme must be used within FlavourThemeProvider');
  }
  return context;
}
