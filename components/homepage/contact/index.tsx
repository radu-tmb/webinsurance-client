'use client';

import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

const ContactSection = () => {
  const router = useRouter();

  const handleContact = () => {
    router.push('/contact');
  };

  return (
    <section className="relative bg-gradient-to-r from-primary via-primary-light to-primary-dark py-16 text-white overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-light/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-left">
            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left">
                Sună Acum
              </h2>
              <div className="space-y-3">
                <a
                  href="tel:0711909111"
                  className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 hover:bg-white/15 transition-colors"
                >
                  <PhoneIcon className="h-5 w-5 text-accent-light flex-shrink-0" />
                  <span className="text-sm font-medium">
                    Achiziții & Finanțări: 0711909111
                  </span>
                </a>
                <a
                  href="tel:0761446629"
                  className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 hover:bg-white/15 transition-colors"
                >
                  <PhoneIcon className="h-5 w-5 text-accent-light flex-shrink-0" />
                  <span className="text-sm font-medium">
                    Asigurări: 0761446629
                  </span>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left">
                Email
              </h2>
              <a
                href="mailto:comenzi@webinsurance.ro"
                className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 hover:bg-white/15 transition-colors"
              >
                <EnvelopeIcon className="h-5 w-5 text-accent-light flex-shrink-0" />
                <span className="text-sm font-medium">
                  comenzi@webinsurance.ro
                </span>
              </a>
            </div>
          </div>

          <button
            onClick={handleContact}
            className="w-full max-w-sm mx-auto bg-accent hover:bg-accent-light px-6 py-3 rounded-xl font-semibold text-primary shadow-lg hover:shadow-xl transition-all duration-300 focus:ring-2 focus:ring-accent focus:outline-none hover:scale-105 text-base"
          >
            Contactează-ne acum
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
