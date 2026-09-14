import { ShieldCheckIcon } from '@heroicons/react/24/outline';
import { Metadata } from 'next';

import InfoBanner from '@/components/InfoBanner';
import PageHeader from '@/components/layout/PageHeader';
import { HouseWizard as HouseOptionalWizard } from '@e30alex/insuretech-insurance-forms-antd';

export const metadata: Metadata = {
  title:
    'Asigurare facultativă locuință online – Protejează-ți Casa | Asig24.ro',
  description:
    'Protejează-ți locuința cu asigurare facultativă online. Încheie rapid și simplu polița pe Asig24.ro și primește documentele direct pe email.',
  keywords:
    'asigurare facultativă locuință, asigurare locuință online, poliță locuință, asigurare online',
  openGraph: {
    title:
      'Asigurare facultativă locuință online – Protejează-ți Casa | Asig24.ro',
    description:
      'Protejează-ți locuința cu asigurare facultativă online. Încheie rapid și simplu polița pe Asig24.ro și primește documentele direct pe email.',
    type: 'website',
    url: 'https://Asig24.ro/asigurare-facultativa-locuinta',
  },
};

export default function OptionalHouseInsurancePage() {
  return (
    <>
      <PageHeader
        icon={ShieldCheckIcon}
        title="Asigurare facultativă locuință online"
        description="Protejează-ți locuința cu asigurare facultativă online completă. Încheie rapid și simplu polița pe Asig24.ro și primește documentele direct pe email, pentru siguranța casei tale."
        baseColor="orange"
        accentColor="amber"
      />

      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <InfoBanner />
        </div>
      </section>

      <HouseOptionalWizard />
    </>
  );
}
