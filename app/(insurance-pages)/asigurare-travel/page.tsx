import { GlobeAltIcon } from '@heroicons/react/24/outline';
import { Metadata } from 'next';

import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';
import { TravelWizard } from '@e30alex/insuretech-insurance-forms-antd';

export const metadata: Metadata = {
  title:
    'Asigurare de călătorie online – Protecție pentru călătoriile tale | Asig24.ro',
  description:
    'Încheie online asigurarea medicală pentru călătorie. Protecție completă în străinătate, proces rapid și documentele livrate pe email. Începe acum!',
  keywords:
    'asigurare travel, asigurare calatorie, asigurare medicala, asigurare online',
  openGraph: {
    title:
      'Asigurare de călătorie online – Protecție pentru călătoriile tale | Asig24.ro',
    description:
      'Încheie online asigurarea medicală pentru călătorie. Protecție completă în străinătate, proces rapid și documentele livrate pe email. Începe acum!',
    type: 'website',
    url: 'https://Asig24.ro/asigurare-travel',
  },
};

export default function TravelInsurancePage() {
  return (
    <>
      <PageHeader
        icon={GlobeAltIcon}
        title="Asigurare Travel online"
        description="Protejează-te în timpul călătoriilor cu asigurări de călătorie complete și accesibile. Acoperire medicală, anulare călătorie și bagaje."
        baseColor="purple"
        accentColor="violet"
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <TravelWizard />
    </>
  );
}
