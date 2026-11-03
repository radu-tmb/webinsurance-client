import { Metadata } from 'next';

import PartnerCarousel from '@/components/homepage/PartnerCarousel';
import WhyChooseUsSection from '@/components/homepage/WhyChooseUsSection';
import ContactSection from '@/components/homepage/contact';
import HeroSection from '@/components/homepage/hero';
import ServicesSection from '@/components/homepage/services';

export const metadata: Metadata = {
  title:
    'WebInsurance - Asigurări online, Import Auto şi Finanţare',
  description:
    'Descoperă cele mai bune oferte de asigurări online. RCA, CASCO, locuință, viață, travel și multe altele. Prețuri competitive și servicii profesionale.',
  keywords:
    'asigurări, RCA, CASCO, locuință, viață, travel, business, online, România',
  openGraph: {
    title: 'WebInsurance - Asigurări online',
    description:
      'Protecție completă pentru viitorul tău cu cele mai bune oferte de asigurări.',
    type: 'website',
    url: 'https://webinsurance.ro',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WebInsurance - Asigurări online',
    description: 'Protecție completă pentru viitorul tău.',
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />

      <PartnerCarousel />

      <ServicesSection />

      <WhyChooseUsSection />

      <ContactSection />
    </>
  );
}
