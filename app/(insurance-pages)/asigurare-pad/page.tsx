import { HomeIcon } from '@heroicons/react/24/outline';
import { Metadata } from 'next';

import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';
import { PadWizard as PADWizard } from '@e30alex/insuretech-insurance-forms-antd';

export const metadata: Metadata = {
  title: 'Asigurare PAD online – Încheie polița rapid pe Asig24.ro',
  description:
    'Încheie asigurarea PAD pentru proprietatea ta. Proces rapid, prețuri competitive și documente livrate pe email. Protecție completă pentru proprietăți.',
  keywords: 'asigurare PAD, asigurare proprietate, asigurare locuință, România',
  openGraph: {
    title: 'Asigurare PAD online – Încheie polița rapid pe Asig24.ro',
    description:
      'Încheie asigurarea PAD pentru proprietatea ta. Proces rapid, prețuri competitive și documente livrate pe email. Protecție completă pentru proprietăți.',
    type: 'website',
    url: 'https://Asig24.ro/asigurare-pad',
  },
};

export default function PADInsurancePage() {
  return (
    <>
      <PageHeader
        icon={HomeIcon}
        title="Asigurare PAD online"
        description="Protejează-ți proprietatea cu asigurare PAD online. Încheie rapid polița PAD pentru locuința ta și primește documentele direct pe email. Acoperire pentru dezastre naturale."
        baseColor="green"
        accentColor="emerald"
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <PADWizard />
    </>
  );
}
