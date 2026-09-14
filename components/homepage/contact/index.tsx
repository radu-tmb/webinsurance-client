'use client';

import {
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

const ContactSection = () => {
  const router = useRouter();

  const handleContact = () => {
    router.push('/contact');
  };

  return (
    <section className="relative bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 py-16 text-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl md:text-3xl font-bold">
              Suntem aici pentru{' '}
              <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                tine
              </span>
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Contactează-ne pentru o consultație gratuită și o ofertă
              personalizată
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <a
              href="tel:0741055712"
              className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20"
            >
              <PhoneIcon className="h-5 w-5 text-accent-light" />
              <span className="text-sm font-medium">0741 055 712</span>
            </a>
            <a
              href="mailto:contact@asig24.ro"
              className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20"
            >
              <EnvelopeIcon className="h-5 w-5 text-accent-light" />
              <span className="text-sm font-medium">contact@asig24.ro</span>
            </a>
            <div className="flex items-center justify-center space-x-2 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20">
              <MapPinIcon className="h-5 w-5 text-accent-light" />
              <span className="text-sm font-medium">Cluj-Napoca, România</span>
            </div>
          </div>

          <button
            onClick={handleContact}
            className="w-full max-w-sm mx-auto bg-gradient-to-r from-accent to-accent-light hover:from-accent-dark hover:to-accent px-6 py-3 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 focus:ring-2 focus:ring-accent focus:outline-none hover:scale-105 text-base"
          >
            Contactează-ne acum
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
