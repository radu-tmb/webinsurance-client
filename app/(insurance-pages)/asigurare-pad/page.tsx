import { PadWizard as PADWizard } from '@e30alex/insuretech-insurance-forms-antd';
import { Metadata } from 'next';

import AccountBenefits from '@/components/AccountBenefits';
import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Asigurare pentru LOCUINȚĂ online - WebInsurance',
  description:
    'Încheie asigurarea PAD pentru proprietatea ta. Proces rapid, prețuri competitive și documente livrate pe email. Protecție completă pentru proprietăți.',
  keywords: 'asigurare PAD, asigurare proprietate, asigurare locuință, România',
  openGraph: {
    title: 'Asigurare pentru LOCUINȚĂ online - WebInsurance',
    description:
      'Încheie asigurarea PAD pentru proprietatea ta. Proces rapid, prețuri competitive și documente livrate pe email. Protecție completă pentru proprietăți.',
    type: 'website',
    url: 'https://webinsurance.ro/asigurare-pad',
  },
};

export default function PADInsurancePage() {
  return (
    <>
      <PageHeader
        variant="light"
        title="Asigurare pentru LOCUINȚĂ online"
        description="Asigurarea PAD este obligatorie pentru protejarea oricărei locuințe din România."
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <PADWizard />

      <AccountBenefits />
    </>
  );
}
