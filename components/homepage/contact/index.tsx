'use client';

import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

const contactLinkClass =
  'flex items-center space-x-3 rounded-lg border border-[#1e293b] bg-white p-3 text-[#1e293b] transition-colors hover:bg-gray-200';

const ContactSection = () => {
  const router = useRouter();

  return (
    <section className="relative overflow-hidden bg-neutral py-16 text-[#1e293b]">
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 text-center">
          <div className="grid grid-cols-1 gap-8 text-left md:grid-cols-2 md:gap-12">
            <div className="space-y-4">
              <h2 className="text-center text-2xl font-bold md:text-left md:text-3xl">
                Sună Acum
              </h2>
              <div className="space-y-3">
                <a href="tel:0711909111" className={contactLinkClass}>
                  <PhoneIcon className="h-5 w-5 flex-shrink-0 text-accent" />
                  <span className="text-sm font-medium">
                    Achiziții & Finanțări: 0711909111
                  </span>
                </a>
                <a href="tel:0724906906" className={contactLinkClass}>
                  <PhoneIcon className="h-5 w-5 flex-shrink-0 text-accent" />
                  <span className="text-sm font-medium">
                    Asigurări: 0724906906
                  </span>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-center text-2xl font-bold md:text-left md:text-3xl">
                Email
              </h2>
              <a
                href="mailto:contact@webinsurance.ro"
                className={contactLinkClass}
              >
                <EnvelopeIcon className="h-5 w-5 flex-shrink-0 text-accent" />
                <span className="text-sm font-medium">
                  contact@webinsurance.ro
                </span>
              </a>
            </div>
          </div>

          <button
            onClick={() => router.push('/contact')}
            className="mx-auto w-full max-w-sm rounded-xl border border-[#1e293b] bg-white px-6 py-3 text-base font-semibold text-[#1e293b] transition-colors duration-200 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1e293b]"
          >
            Contactează-ne acum
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
