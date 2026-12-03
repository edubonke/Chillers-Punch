import React from 'react';
import { SignatureHero } from '../components/SignatureHero';
import { FlavourExplorer } from '../components/FlavourExplorer';
import { ProductDiscoverySection } from '../components/ProductDiscoverySection';
import { OurStorySection } from '../components/OurStorySection';
import { ForTheChillersSection } from '../components/ForTheChillersSection';
import { SipNChillSection } from '../components/SipNChillSection';
import { StockistsSection } from '../components/StockistsSection';

export const HomePage: React.FC = () => {
  return (
    <div>
      <SignatureHero />
      <FlavourExplorer />
      <ProductDiscoverySection />
      <OurStorySection />
      <ForTheChillersSection />
      <SipNChillSection />
      <StockistsSection />
    </div>
  );
};
