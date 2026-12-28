import { HouseWizard as HouseOptionalWizard } from '@e30alex/insuretech-insurance-forms-antd';
import { Metadata } from 'next';

import AccountBenefits from '@/components/AccountBenefits';
import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Asigurare facultativă locuință online - WebInsurance',
  description:
    'Protejează-ți locuința cu asigurare facultativă online. Încheie rapid și simplu polița pe WebInsurance.ro și primește documentele direct pe email.',
  keywords:
    'asigurare facultativă locuință, asigurare locuință online, poliță locuință, asigurare online',
  openGraph: {
    title: 'Asigurare facultativă locuință online - WebInsurance',
    description:
      'Protejează-ți locuința cu asigurare facultativă online. Încheie rapid și simplu polița pe WebInsurance.ro și primește documentele direct pe email.',
    type: 'website',
    url: 'https://webinsurance.ro/asigurare-facultativa-locuinta',
  },
};

export default function OptionalHouseInsurancePage() {
  return (
    <>
      <PageHeader
        variant="light"
        title="Asigurare facultativă locuință online"
        description="Completează protecția casei tale! Asigurarea obligatorie nu te apără de incendiu și furt."
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <HouseOptionalWizard />

      <AccountBenefits />
    </>
  );
}
