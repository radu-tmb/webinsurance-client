import { Metadata } from 'next';

import AccountBenefits from '@/components/AccountBenefits';
import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';
import { MalpraxisWizard } from '@e30alex/insuretech-insurance-forms-antd';

export const metadata: Metadata = {
  title: 'Asigurare de MALPRAXIS online - WebInsurance',
  description:
    'Încheie online asigurarea de malpraxis pentru medici, personal medical și farmaciști. Compară ofertele, plătește online și primești polița pe email. Începe acum!',
  keywords:
    'asigurare malpraxis, asigurare malpraxis online, raspundere civila profesionala, asigurare medici, asigurare farmacisti',
  openGraph: {
    title: 'Asigurare de MALPRAXIS online - WebInsurance',
    description:
      'Încheie online asigurarea de malpraxis pentru medici, personal medical și farmaciști. Compară ofertele, plătește online și primești polița pe email. Începe acum!',
    type: 'website',
    url: 'https://webinsurance.ro/asigurare-malpraxis',
  },
};

export default function MalpraxisInsurancePage() {
  return (
    <>
      <PageHeader
        variant="light"
        title="Asigurare de MALPRAXIS online"
        description="Asigurarea de malpraxis acoperă răspunderea civilă profesională a personalului medical și farmaceutic, dacă un pacient îți impută prejudicii produse în exercitarea profesiei."
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <MalpraxisWizard />

      <AccountBenefits />
    </>
  );
}
