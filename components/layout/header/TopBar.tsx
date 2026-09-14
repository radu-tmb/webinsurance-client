import { WhatsAppOutlined } from '@ant-design/icons';
import { EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

const TopBar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-end items-center gap-4">
          <a
            href="tel:0741055712"
            className="flex sm:hidden items-center space-x-2 sm:space-x-3 group cursor-pointer hover:bg-white/10 rounded-lg px-2 sm:px-3 py-1 transition-all duration-200"
          >
            <PhoneIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-300 group-hover:text-white transition-colors" />
          </a>

          <Link
            href="https://wa.me/+40741055712"
            target="_blank"
            className="flex sm:hidden items-center space-x-2 sm:space-x-3 group cursor-pointer hover:bg-white/10 rounded-lg px-2 sm:px-3 py-1 transition-all duration-200"
          >
            <WhatsAppOutlined className="block text-[14px] leading-none text-green-400 group-hover:text-white transition-colors" />
          </Link>

          <Link
            href="mailto:contact@asig24.ro"
            className="flex sm:hidden items-center space-x-2 sm:space-x-3 group cursor-pointer hover:bg-white/10 rounded-lg px-2 sm:px-3 py-1 transition-all duration-200"
          >
            <EnvelopeIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-300 group-hover:text-white transition-colors" />
          </Link>

          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="tel:0741055712"
              className="flex items-center space-x-2 sm:space-x-3 group cursor-pointer hover:bg-white/10 rounded-lg px-2 sm:px-3 py-1 transition-all duration-200"
            >
              <PhoneIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-300 group-hover:text-white transition-colors" />
              <span className="text-xs sm:text-sm font-medium">
                0741 055 712
              </span>
            </a>

            <Link
              href="https://wa.me/+40741055712"
              target="_blank"
              className="flex items-center space-x-2 sm:space-x-3 group cursor-pointer hover:bg-white/10 rounded-lg px-2 sm:px-3 py-1 transition-all duration-200"
            >
              <WhatsAppOutlined className="text-base sm:text-[20px] leading-none text-green-400 group-hover:text-white transition-colors" />
              <span className="text-xs sm:text-sm font-medium">Whatsapp</span>
            </Link>

            <Link
              href="mailto:contact@asig24.ro"
              className="flex items-center space-x-2 sm:space-x-3 group cursor-pointer hover:bg-white/10 rounded-lg px-2 sm:px-3 py-1 transition-all duration-200"
            >
              <EnvelopeIcon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-300 group-hover:text-white transition-colors" />
              <span className="text-xs sm:text-sm font-medium">
                contact@asig24.ro
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
