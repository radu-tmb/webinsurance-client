import { RcaWizard } from '@e30alex/insuretech-insurance-forms-antd';
import { Metadata } from 'next';

import AccountBenefits from '@/components/AccountBenefits';
import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Asigurare RCA - WebInsurance',
  description:
    'Încheie asigurarea RCA obligatorie pentru vehiculul tău. Proces rapid, prețuri competitive și documente livrate pe email. Protecție completă conform legii.',
  keywords:
    'asigurare RCA, asigurare auto, asigurare obligatorie, vehicule, România',
  openGraph: {
    title: 'Asigurare RCA - WebInsurance',
    description:
      'Asigurare RCA obligatorie pentru vehicule. Proces rapid și prețuri competitive.',
    type: 'website',
    url: 'https://webinsurance.ro/asigurare-rca',
  },
};

export default function RCAInsurancePage() {
  return (
    <>
      <PageHeader
        variant="light"
        title="Asigurare RCA"
        description="Asigurarea RCA este obligatorie pentru toate vehiculele înmatriculate în România."
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <RcaWizard />

      <AccountBenefits />
    </>
  );
}
