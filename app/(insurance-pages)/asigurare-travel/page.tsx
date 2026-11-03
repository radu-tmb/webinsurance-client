import { Metadata } from 'next';

import AccountBenefits from '@/components/AccountBenefits';
import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';
import { TravelWizard } from '@e30alex/insuretech-insurance-forms-antd';

export const metadata: Metadata = {
  title:
    'Asigurare de CĂLĂTORIE online - WebInsurance',
  description:
    'Încheie online asigurarea medicală pentru călătorie. Protecție completă în străinătate, proces rapid și documentele livrate pe email. Începe acum!',
  keywords:
    'asigurare travel, asigurare calatorie, asigurare medicala, asigurare online',
  openGraph: {
    title:
      'Asigurare de CĂLĂTORIE online - WebInsurance',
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
        variant="light"
        title="Asigurare de CĂLĂTORIE online"
        description="Protejează-te în orice călătorie cu o asigurare completă și accesibilă. Beneficiezi de acoperire pentru urgențe medicale, anularea zborului și siguranța bagajelor."
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <TravelWizard />

      <AccountBenefits />
    </>
  );
}
