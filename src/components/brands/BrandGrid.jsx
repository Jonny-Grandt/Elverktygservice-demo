import React from 'react';
import { Award } from 'lucide-react';
import { servicedBrandsData } from '../../data/brandsData';
import { BrandSection } from './BrandSection';

export function BrandGrid() {
  return (
    <BrandSection
      id="ovriga-varumarken"
      sectionClassName="py-12 md:py-20"
      badgeIcon={Award}
      badgeLabel="Service & Reparation"
      title="Övriga märken vi servar & reparerar"
      description="Vi utför även felsökning, reparation och löpande underhåll på Paslode, Senco, Bosch, Milwaukee, Flex, DeWalt och många fler fabrikat i vår verkstad i Jönköping."
      brands={servicedBrandsData}
    />
  );
}
