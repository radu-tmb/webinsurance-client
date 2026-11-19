import { Metadata } from 'next';

import AccountBenefits from '@/components/AccountBenefits';
import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';
import { CascoWizard } from '@e30alex/insuretech-insurance-forms-antd';

export const metadata: Metadata = {
  title: 'Asigurare CASCO online - WebInsurance',
  description:
    'Încheie online asigurarea CASCO pentru vehiculul tău. Compară ofertele asigurătorilor, plătește online și primești polița pe email. Începe acum!',
  keywords:
    'asigurare casco, asigurare casco online, casco auto, asigurare facultativa auto, asigurare vehicule',
  openGraph: {
    title: 'Asigurare CASCO online - WebInsurance',
    description:
      'Încheie online asigurarea CASCO pentru vehiculul tău. Compară ofertele asigurătorilor, plătește online și primești polița pe email. Începe acum!',
    type: 'website',
    url: 'https://webinsurance.ro/asigurare-casco',
  },
};

export default function CascoInsurancePage() {
  return (
    <>
      <PageHeader
        variant="light"
        title="Asigurare CASCO online"
        description="Asigurarea CASCO este facultativă și acoperă daunele produse propriului vehicul, furtul și alte riscuri neprevăzute."
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <CascoWizard />

      <AccountBenefits />
    </>
  );
}
