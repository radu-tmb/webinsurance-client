import { TruckIcon } from '@heroicons/react/24/outline';
import { Metadata } from 'next';

import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';
import { RcaWizard } from '@e30alex/insuretech-insurance-forms-antd';

export const metadata: Metadata = {
  title: 'Asigurare RCA - Asig24 | Asigurare Obligatorie pentru Vehicule',
  description:
    'Încheie asigurarea RCA obligatorie pentru vehiculul tău. Proces rapid, prețuri competitive și documente livrate pe email. Protecție completă conform legii.',
  keywords:
    'asigurare RCA, asigurare auto, asigurare obligatorie, vehicule, România',
  openGraph: {
    title: 'Asigurare RCA - Asig24',
    description:
      'Asigurare RCA obligatorie pentru vehicule. Proces rapid și prețuri competitive.',
    type: 'website',
    url: 'https://Asig24.ro/asigurare-rca',
  },
};

export default function RCAInsurancePage() {
  return (
    <>
      <PageHeader
        icon={TruckIcon}
        title="Asigurare RCA"
        description="Asigurarea RCA este obligatorie pentru toate vehiculele înmatriculate în România. Încheie rapid și simplu asigurarea de care ai nevoie."
        baseColor="blue"
        accentColor="indigo"
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <RcaWizard />
    </>
  );
}
