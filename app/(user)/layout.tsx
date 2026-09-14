import {
  ArrowRightIcon,
  BellIcon,
  HeartIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import React from 'react';

function UserPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-10 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8">
          <Link
            href="/profil"
            className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-3 sm:p-4 md:p-6 hover:shadow-xl transition-all duration-200 hover:scale-105 cursor-pointer text-left w-full group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
              <div className="flex-1">
                <p className="text-xs sm:text-sm font-bold text-gray-600 group-hover:text-blue-600 transition-colors">
                  Profilul meu
                </p>
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-blue-100 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors self-end sm:self-auto">
                <ShieldCheckIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center mt-2 sm:mt-3 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs sm:text-sm font-medium">Vezi</span>
              <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
            </div>
          </Link>

          <Link
            href="/politele-mele"
            className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-3 sm:p-4 md:p-6 hover:shadow-xl transition-all duration-200 hover:scale-105 cursor-pointer text-left w-full group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
              <div className="flex-1">
                <p className="text-xs sm:text-sm font-bold text-gray-600 group-hover:text-green-600 transition-colors">
                  Politele mele
                </p>
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-green-100 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors self-end sm:self-auto">
                <ShieldCheckIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center mt-2 sm:mt-3 text-green-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs sm:text-sm font-medium">Vezi toate</span>
              <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
            </div>
          </Link>

          <Link
            href="/oferte-salvate"
            className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-3 sm:p-4 md:p-6 hover:shadow-xl transition-all duration-200 hover:scale-105 cursor-pointer text-left w-full group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
              <div className="flex-1">
                <p className="text-xs sm:text-sm font-bold text-gray-600 group-hover:text-pink-600 transition-colors">
                  Oferte Salvate
                </p>
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-pink-100 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:bg-pink-200 transition-colors self-end sm:self-auto">
                <HeartIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-pink-600" />
              </div>
            </div>
            <div className="flex items-center mt-2 sm:mt-3 text-pink-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs sm:text-sm font-medium">Vezi toate</span>
              <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
            </div>
          </Link>

          <Link
            href="/notificari"
            className="bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 p-3 sm:p-4 md:p-6 hover:shadow-xl transition-all duration-200 hover:scale-105 cursor-pointer text-left w-full group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
              <div className="flex-1">
                <p className="text-xs sm:text-sm font-bold text-gray-600 group-hover:text-yellow-600 transition-colors">
                  Notificări
                </p>
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-yellow-100 rounded-lg sm:rounded-xl flex items-center justify-center group-hover:bg-yellow-200 transition-colors self-end sm:self-auto">
                <BellIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-yellow-600" />
              </div>
            </div>
            <div className="flex items-center mt-2 sm:mt-3 text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-xs sm:text-sm font-medium">Vezi toate</span>
              <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
            </div>
          </Link>
        </div>

        {children}
      </div>
    </div>
  );
}

export default UserPageLayout;
