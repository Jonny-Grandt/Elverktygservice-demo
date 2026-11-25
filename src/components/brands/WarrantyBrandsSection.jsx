import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { warrantyBrandsData } from '../../data/brandsData';
import { BrandSection } from './BrandSection';

export function WarrantyBrandsSection() {
  return (
    <BrandSection
      id="varumarken"
      sectionClassName="py-16 md:py-20 bg-gradient-to-b from-transparent via-amber-500/[0.02] to-transparent"
      badgeIcon={ShieldCheck}
      badgeLabel="Auktoriserad Garantiverkstad"
      title="Vi utför garantiservice på dessa märken"
      description="Som auktoriserad servicepartner utför vi garantiservice och garantireparationer med originaldelar på följande fabrikat. Glöm inte att bifoga kvitto vid garantiärenden."
      brands={warrantyBrandsData}
    />
  );
}
