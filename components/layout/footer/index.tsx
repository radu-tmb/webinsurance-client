import { WhatsAppOutlined } from '@ant-design/icons';
import {
  BriefcaseIcon,
  BuildingOfficeIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  HomeIcon,
  LifebuoyIcon,
  MapPinIcon,
  PhoneIcon,
  ScaleIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import CarIcon from '@/components/icons/CarIcon';

const footerPhoneNumbers = [
  {
    label: 'Achiziții & Finanțări',
    display: '0711909111',
    tel: 'tel:0711909111',
    whatsapp: 'https://wa.me/+40711909111',
  },
  {
    label: 'Asigurări',
    display: '0724906906',
    tel: 'tel:0724906906',
    whatsapp: 'https://wa.me/+40724906906',
  },
];

const Footer = () => {
  const navigation = {
    services: [
      { name: 'RCA', href: '/asigurare-rca', icon: CarIcon },
      {
        name: 'CASCO',
        href: '/asigurare-casco',
        icon: WrenchScrewdriverIcon,
      },
      {
        name: 'ASISTENȚĂ RUTIERĂ',
        href: '/asigurare-asistenta-rutiera',
        icon: LifebuoyIcon,
      },
      {
        name: 'Import Auto WEBCAR.eu',
        href: '/solutii-webcar',
        icon: CarIcon,
      },
      {
        name: 'CĂLĂTORIE',
        href: '/asigurare-travel',
        icon: GlobeAltIcon,
      },
      { name: 'LOCUINȚĂ', href: '/asigurare-pad', icon: HomeIcon },
      {
        name: 'Asigurare facultativă locuințe',
        href: '/asigurare-facultativa-locuinta',
        icon: ShieldCheckIcon,
      },
      {
        name: 'MALPRAXIS',
        href: '/asigurare-malpraxis',
        icon: BriefcaseIcon,
      },
    ],
    social: [
      {
        name: 'Facebook',
        href: '#',
        icon: (props: React.SVGProps<SVGSVGElement>) => (
          <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
            <path
              fillRule="evenodd"
              d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
      {
        name: 'Instagram',
        href: '#',
        icon: (props: React.SVGProps<SVGSVGElement>) => (
          <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
            <path
              fillRule="evenodd"
              d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
      {
        name: 'LinkedIn',
        href: '#',
        icon: (props: React.SVGProps<SVGSVGElement>) => (
          <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
            <path
              fillRule="evenodd"
              d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
              clipRule="evenodd"
            />
          </svg>
        ),
      },
    ],
  };

  return (
    <footer className="border-t border-gray-200 bg-neutral text-[#1e293b]">
      <div className="max-w-7xl mx-auto py-12 px-4 overflow-hidden sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <Image
                src="/images/logo-webinsurance.svg"
                alt="webinsurance.ro"
                width={543}
                height={96}
                className="h-auto w-48"
                unoptimized
              />
              <p className="mt-3 text-sm text-gray-600">
                Asigurări rapide. Import Auto. Garanție și Finanțare.
              </p>
            </div>
            <p className="text-gray-700 mb-6 leading-relaxed font-semibold">
              WebInsurance.ro × WEBCAR.eu
            </p>

            <p className="text-gray-700 mb-6 leading-relaxed">
              Cumperi o mașină sigură din Europa și asigurările făcute pe loc.
              (RCA, CASCO, TRAVEL).
            </p>

            <p className="text-gray-700 mb-6 leading-relaxed">
              Te ajutăm de la început până la sfârșit. Tu doar îți alegi mașina,
              iar noi o protejăm imediat, totul rapid, în siguranță și
              transparent.
            </p>
          </div>

          {/* Services */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-[#1e293b] mb-4">
              Serviciile noastre
            </h3>
            <div className="space-y-2">
              {navigation.services.map(service => {
                const isImportAuto = service.href === '/solutii-webcar';

                return (
                  <Link
                    key={service.name}
                    href={service.href}
                    className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors duration-200 group"
                  >
                    {isImportAuto ? (
                      <Image
                        src="/images/w-ins-icon-gold.png"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 rounded-sm"
                        unoptimized
                      />
                    ) : (
                      <service.icon className="h-4 w-4 text-accent group-hover:text-accent-dark" />
                    )}
                    <span>{service.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-[#1e293b] mb-4">
              Link-uri rapide
            </h3>
            <div className="space-y-2">
              <Link
                href="/termeni-si-conditii"
                className="block text-gray-700 hover:text-accent transition-colors duration-200"
              >
                Termeni și condiții
              </Link>
              <Link
                href="/politica-de-confidentialitate-gdpr"
                className="block text-gray-700 hover:text-accent transition-colors duration-200"
              >
                Politica de confidențialitate (GDPR)
              </Link>
              <Link
                href="/politica-de-utilizare-cookies"
                className="block text-gray-700 hover:text-accent transition-colors duration-200"
              >
                Politica de utilizare a cookie-urilor
              </Link>
            </div>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-1">
            <div>
              <h4 className="text-lg font-semibold text-[#1e293b] mb-4">
                &nbsp;
              </h4>
              <div className="flex space-x-4 mb-6">
                {navigation.social.map(item => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-600 hover:text-accent transition-colors duration-200"
                  >
                    <span className="sr-only">{item.name}</span>
                    <item.icon className="h-6 w-6" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              {footerPhoneNumbers.map(phone => (
                <div key={phone.display} className="flex flex-col gap-1">
                  <span className="text-gray-700">{phone.label}</span>
                  <span className="flex items-center gap-3">
                    <span className="text-gray-700">{phone.display}</span>
                    <a
                      href={phone.tel}
                      aria-label={`Sună la ${phone.display}`}
                      title={`Sună la ${phone.display}`}
                      className="text-accent transition-colors hover:text-[#1e293b]"
                    >
                      <PhoneIcon className="h-5 w-5" />
                    </a>
                    <Link
                      href={phone.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${phone.display}`}
                      title={`WhatsApp ${phone.display}`}
                      className="text-green-500 transition-colors hover:text-green-600"
                    >
                      <WhatsAppOutlined className="block text-[20px] leading-none" />
                    </Link>
                  </span>
                </div>
              ))}
              <a
                href="mailto:contact@webinsurance.ro"
                className="flex items-center space-x-3"
              >
                <EnvelopeIcon className="h-5 w-5 text-accent" />
                <span className="text-gray-700">contact@webinsurance.ro</span>
              </a>
              <div className="flex items-center space-x-3">
                <MapPinIcon className="h-5 w-5 text-accent" />
                <span className="text-gray-700">Cluj-Napoca, România</span>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory Information */}
        <div className="border-t border-gray-300 pt-8 mb-6">
          <div className="rounded-xl border-2 border-gray-400 bg-white p-6">
            <div className="flex items-center justify-center mb-4">
              <ScaleIcon className="h-6 w-6 text-accent mr-2" />
              <h4 className="text-lg font-semibold text-[#1e293b]">
                Informații regulatorii
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-center justify-items-center">
              <div className="flex flex-col items-center space-y-2">
                <BuildingOfficeIcon className="h-8 w-8 text-accent" />
                <p className="text-sm font-medium text-[#1e293b]">
                  Distribuția polițelor de asigurare se realizează prin
                  platforma webinsurance.ro.
                  <br />
                  Agent: <span className="font-semibold">Gal Horea Mihai</span>,
                  Cod RAF: <span className="font-semibold">43176</span>, în
                  calitate de asistent în brokeraj al Inter Broker de Asigurare
                </p>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <a
                  href="https://www.asfromania.ro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center space-y-2 hover:text-accent transition-colors duration-200"
                >
                  <BuildingOfficeIcon className="h-8 w-8 text-yellow-400" />
                  <div>
                    <p className="text-sm font-medium text-[#1e293b]">ASF</p>
                    <p className="text-xs text-gray-600">
                      Autoritatea de Supraveghere Financiară
                    </p>
                  </div>
                </a>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <a
                  href="https://anpc.ro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center space-y-2 hover:text-accent transition-colors duration-200"
                >
                  <ScaleIcon className="h-8 w-8 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-[#1e293b]">ANPC</p>
                    <p className="text-xs text-gray-600">
                      Protecția consumatorilor
                    </p>
                  </div>
                </a>
              </div>

              <div className="flex flex-col items-center space-y-2">
                <a
                  href="https://www.salfin.ro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center space-y-2 hover:text-accent transition-colors duration-200"
                >
                  <ScaleIcon className="h-8 w-8 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-[#1e293b]">SALFIN</p>
                    <p className="text-xs text-gray-600">
                      Soluționare alternativă a litigiilor
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-300 pt-6">
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              © 2026 WebInsurance. Toate drepturile rezervate.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
