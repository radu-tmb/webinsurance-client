import { WhatsAppOutlined } from '@ant-design/icons';
import {
  ChatBubbleLeftRightIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';
import { Metadata } from 'next';
import Link from 'next/link';

import ContactForm from '@/components/contact/ContactForm';

const CONTACT_PHONE_NUMBERS = [
  {
    label: 'Asigurări',
    display: '0724906906',
    tel: 'tel:0724906906',
    whatsapp: 'https://wa.me/+40724906906',
  },
  {
    label: 'Import Auto şi Finanţare WEBCAR',
    display: '0711909111',
    tel: 'tel:0711909111',
    whatsapp: 'https://wa.me/+40711909111',
  },
];

type FaqItem = {
  question: string;
  answer: string;
};

const WEBINSURANCE_FAQS: FaqItem[] = [
  {
    question: 'Cum închei o poliță?',
    answer:
      'Poți încheia o poliță direct pe platformă, urmând pașii din procesul de achiziție.',
  },
  {
    question: 'Cum descarc polița?',
    answer:
      'După plată, polița apare în secțiunea „Polițele mele”, de unde o poți descărca oricând.',
  },
  {
    question: 'Ce metode de plată sunt disponibile?',
    answer: 'Plata se face online, cu cardul, rapid și în siguranță.',
  },
  {
    question: 'Cum reînnoiesc o poliță?',
    answer: 'Reînnoirea se face din contul tău, în câteva clicuri.',
  },
];

const WEBCAR_FAQS: FaqItem[] = [
  {
    question: 'Care sunt pașii pentru achiziția unei mașini?',
    answer:
      'Completezi cererea, primești oferta, confirmi achiziția, iar WEBCAR se ocupă de verificare, acte și livrare.',
  },
  {
    question: 'Ce înseamnă o mașină „la cheie”?',
    answer:
      'Mașina este livrată pregătită pentru utilizare: verificată, cu acte în regulă și gata de înmatriculare.',
  },
  {
    question: 'Vă ocupați de transport și înmatriculare?',
    answer:
      'Da. WEBCAR poate gestiona transportul, înmatricularea și toate formalitățile necesare.',
  },
  {
    question: 'Pot refuza mașina dacă nu corespunde ofertei finale?',
    answer: 'Da. Dacă mașina nu respectă oferta acceptată, o poți refuza.',
  },
];

const FaqColumn = ({ title, items }: { title: string; items: FaqItem[] }) => {
  return (
    <div>
      <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-5">
        {title}
      </h3>
      <div className="space-y-5">
        {items.map(item => (
          <div key={item.question}>
            <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">
              {item.question}
            </h4>
            <p className="text-sm text-gray-600">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const metadata: Metadata = {
  title: 'Contact - WebInsurance',
  description:
    'Contactează echipa WebInsurance pentru asistență și suport. Suntem aici să te ajutăm cu toate întrebările tale despre asigurări.',
  openGraph: {
    title: 'Contactează-ne - WebInsurance',
    description: 'Suport și asistență pentru asigurări cu WebInsurance.',
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      <section className="bg-white rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div>
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary rounded-xl sm:rounded-2xl flex items-center justify-center">
                <ChatBubbleLeftRightIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
            </div>

            <div className="flex-grow-0">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-1">
                Contact
              </h1>
              <p className="text-gray-600 text-sm sm:text-base">
                Ai nevoie de informații rapid? Sună-ne direct, trimite-ne un
                mesaj pe WhatsApp sau folosește formularul și îți vom răspunde
                în cel mai scurt timp.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 lg:p-8">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <EnvelopeIcon className="w-5 h-5 sm:w-6 sm:h-6 mr-2 text-blue-600" />
            Date de contact
          </h2>

          <div className="space-y-6">
            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                <EnvelopeIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                  Email
                </h3>
                <a
                  href="mailto:contact@webinsurance.ro"
                  className="mt-1 text-sm sm:text-base text-blue-700 hover:text-blue-400 transition-colors duration-200"
                >
                  contact@webinsurance.ro
                </a>
                <p className="text-xs sm:text-sm text-gray-500">
                  Răspundem în maxim 24 de ore
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-100 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                <PhoneIcon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                  Telefon
                </h3>
                {CONTACT_PHONE_NUMBERS.map(phone => (
                  <div key={phone.display} className="mt-1 flex flex-col gap-1">
                    <span className="text-sm sm:text-base text-gray-600">
                      {phone.label}
                    </span>
                    <span className="flex items-center gap-3">
                      <span className="text-sm sm:text-base text-gray-600">
                        {phone.display}
                      </span>
                      <a
                        href={phone.tel}
                        aria-label={`Sună la ${phone.display}`}
                        title={`Sună la ${phone.display}`}
                        className="text-primary transition-colors hover:text-blue-500"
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
                <p className="text-xs sm:text-sm text-gray-500">
                  Luni-Vineri, 9:00-18:00
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/20 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPinIcon className="w-5 h-5 sm:w-6 sm:h-6 text-accent-dark" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                  Adresă
                </h3>
                <p className="mt-1 text-sm sm:text-base text-gray-600">
                  Cluj-Napoca, România
                </p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm sm:text-base font-semibold text-gray-900 mb-4">
              Urmărește-ne
            </h3>
            <div className="flex space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg flex items-center justify-center transition-all duration-200"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent/20 hover:bg-accent/30 text-accent-dark rounded-lg flex items-center justify-center transition-all duration-200"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-100 hover:bg-blue-200 text-blue-600 rounded-lg flex items-center justify-center transition-all duration-200"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <ContactForm />
      </section>

      <section className="mt-8 sm:mt-12">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-6 lg:p-8">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-6">
            Întrebări frecvente
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-16">
            <FaqColumn title="Despre WebInsurance" items={WEBINSURANCE_FAQS} />
            <div className="md:border-l md:border-gray-200 md:pl-10 lg:pl-16">
              <FaqColumn title="Despre WEBCAR" items={WEBCAR_FAQS} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
