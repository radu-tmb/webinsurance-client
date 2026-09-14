'use client';

import {
  CheckCircleIcon,
  ClockIcon,
  DocumentTextIcon,
  SparklesIcon,
  UserPlusIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import React, { useEffect, useState } from 'react';

import { useAuth } from '@e30alex/insuretech-insurance-core-client';

const InfoBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  const { isAuthenticated } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  // Don't show banner if user is logged in
  if (isAuthenticated || !isVisible) {
    return null;
  }

  return (
    <div className="relative bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border border-blue-200 rounded-2xl shadow-lg overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-200 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-200 rounded-full translate-y-12 -translate-x-12"></div>
        <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-purple-200 rounded-full -translate-x-10 -translate-y-10"></div>
      </div>

      {/* Close Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="absolute top-4 right-4 z-10 p-2 text-gray-400 hover:text-gray-600 hover:bg-white/50 rounded-full transition-all duration-200"
        aria-label="Închide banner-ul"
      >
        <XMarkIcon className="h-5 w-5" />
      </button>

      <div className="relative z-10 p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row items-start gap-6">
          {/* Left Side - Icon and Title */}
          <div className="flex-shrink-0">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                <SparklesIcon className="h-8 w-8 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">!</span>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="flex-1 min-w-0">
            <div className="mb-4">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                🚀 Creează-ți cont și beneficiezi de avantaje exclusive!
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                Înregistrează-te gratuit și transformă experiența ta de
                asigurare într-una personalizată și eficientă.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-blue-100">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircleIcon className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    Completare automată
                  </h4>
                  <p className="text-xs text-gray-600">
                    Toate câmpurile se completează automat cu datele tale
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-blue-100">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <DocumentTextIcon className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    Polițe centralizate
                  </h4>
                  <p className="text-xs text-gray-600">
                    Găsește toate polițele tale într-un singur loc
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-blue-100">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <ClockIcon className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    Salvare progres
                  </h4>
                  <p className="text-xs text-gray-600">
                    Salvează și continuă formularele mai târziu
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-white/60 rounded-xl border border-blue-100">
                <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <UserPlusIcon className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    Profil personalizat
                  </h4>
                  <p className="text-xs text-gray-600">
                    Ofertă personalizată bazată pe istoricul tău
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => (window.location.href = '/register')}
                className="flex-1 sm:flex-none bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <UserPlusIcon className="h-5 w-5" />
                Creează cont gratuit
              </button>

              <button
                onClick={() => (window.location.href = '/login')}
                className="flex-1 sm:flex-none bg-white hover:bg-gray-50 text-gray-700 font-semibold py-3 px-6 rounded-xl border border-gray-300 transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Am deja cont
              </button>

              <button
                onClick={() => setIsVisible(false)}
                className="flex-1 sm:flex-none bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl border border-gray-300 transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Continuă fără cont
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-4 p-3 bg-blue-100/50 rounded-lg border border-blue-200">
              <p className="text-xs text-blue-800 text-center">
                💡 <strong>Bonus:</strong> Primești notificări despre expirarea
                polițelor și oferte speciale!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoBanner;
