import { RoadAssistanceWizard } from '@e30alex/insuretech-insurance-forms-antd';
import { Metadata } from 'next';

import AccountBenefits from '@/components/AccountBenefits';
import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';

export const metadata: Metadata = {
  title: 'Asigurare asistență rutieră online - WebInsurance',
  description:
    'Încheie online asigurarea de asistență rutieră pentru vehiculul tău. Tractare, depanare și ajutor 24/7 pe drum. Compară ofertele, plătește online și primești polița pe email.',
  keywords:
    'asigurare asistenta rutiera, asistenta rutiera online, tractare auto, depanare auto, asigurare vehicule',
  openGraph: {
    title: 'Asigurare asistență rutieră online - WebInsurance',
    description:
      'Încheie online asigurarea de asistență rutieră pentru vehiculul tău. Tractare, depanare și ajutor 24/7 pe drum. Compară ofertele, plătește online și primești polița pe email.',
    type: 'website',
    url: 'https://webinsurance.ro/asigurare-asistenta-rutiera',
  },
};

export default function RoadAssistanceInsurancePage() {
  return (
    <>
      <PageHeader
        variant="light"
        title="Asigurare asistență rutieră online"
        description="Asigurarea de asistență rutieră îți oferă ajutor rapid în orice situație pe drum: tractare, depanare la fața locului și suport 24/7."
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <RoadAssistanceWizard />

      <AccountBenefits />
    </>
  );
}
