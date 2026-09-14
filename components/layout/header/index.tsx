'use client';

import TopBar from './TopBar';
import DesktopNavigation from './desktop-navigation';
import MobileNavigation from './mobile-navigation';
import {
  ArrowRightIcon,
  ChevronDownIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  HeartIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserIcon,
} from '@heroicons/react/24/outline';
import { notification } from 'antd';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import {
  useAuth,
  useLogout,
  useMe,
  useProfileCompletion,
} from '@e30alex/insuretech-insurance-core-client';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [insuranceDropdownOpen, setInsuranceDropdownOpen] = useState(false);

  const [api, contextHolder] = notification.useNotification();

  const { isComplete, isLoading } = useProfileCompletion();

  const pathname = usePathname();

  const { isAuthenticated, refreshAuthState } = useAuth();

  const { user } = useMe();

  const { logout } = useLogout();

  useEffect(() => {
    // Only show notification after loading is complete and user is authenticated
    if (!isLoading && isAuthenticated && !isComplete) {
      api.warning({
        message: 'Datele personale incomplete',
        description: (
          <div>
            <p className="mb-3">
              Vă rugăm să completați datele pentru a beneficia de completarea
              automata a informatiilor din formularele de asigurare
            </p>

            <Link
              href="/profil"
              className="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              Mergi la Profil →
            </Link>
          </div>
        ),
      });
    }
  }, [isComplete, isLoading, isAuthenticated, api]);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    setAccountDropdownOpen(false);
    setServicesDropdownOpen(false);
    setInsuranceDropdownOpen(false);
  }, [pathname]);

  const handleLogout = () => {
    logout();
    refreshAuthState();
  };

  return (
    <>
      {contextHolder}

      <TopBar />

      {/* Main Header */}
      <header className="fixed top-12 left-0 right-0 z-50 bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="relative">
                  <Image
                    src="/images/logo.jpg"
                    alt="Asig24 Logo"
                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 object-cover"
                    width={56}
                    height={56}
                    loading="eager"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Asig24
                  </span>
                  <span className="text-xs text-gray-500 hidden sm:block">
                    Protecție completă pentru viitorul tău
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <DesktopNavigation />

            {/* Desktop Right Section */}
            <div className="hidden lg:flex lg:items-center lg:space-x-3">
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 border border-gray-200 hover:border-blue-300"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                    {isAuthenticated ? (
                      <span className="text-white uppercase">
                        {user?.firstName[0]}
                        {user?.lastName[0]}
                      </span>
                    ) : (
                      <UserIcon className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <span>Contul meu</span>
                  <ChevronDownIcon
                    className={`w-4 h-4 transition-transform duration-200 ${userDropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isAuthenticated ? (
                  <>
                    {userDropdownOpen && (
                      <div className="absolute right-0 mt-3 w-64 max-w-[calc(100vw-2rem)] rounded-xl shadow-2xl bg-white/95 backdrop-blur-xl ring-1 ring-black/5 border border-gray-200/50 z-50 overflow-hidden">
                        <div className="px-4 py-3 border-b border-gray-100/70 bg-gradient-to-r from-blue-500/5 to-indigo-500/5">
                          <div
                            className="flex items-center space-x-3 hover:bg-blue-50/50 rounded-lg p-2 -m-2 transition-all duration-200 group"
                            onClick={() => setUserDropdownOpen(false)}
                          >
                            <div className="relative flex-shrink-0">
                              <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center ring-2 ring-blue-500/20 group-hover:ring-blue-500/40 transition-all duration-200">
                                <UserIcon className="h-6 w-6 text-white" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                                Contul meu
                              </p>
                              <p className="text-xs text-gray-500 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-medium truncate">
                                Gestionați contul și preferințele
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="py-2">
                          <Link
                            href="/profil"
                            className="w-full flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 group"
                            onClick={() => setUserDropdownOpen(false)}
                          >
                            <div className="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3 group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
                              <UserIcon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <p className="font-medium truncate">
                                Date personale
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                Profil și setări
                              </p>
                            </div>
                          </Link>

                          <Link
                            href="/politele-mele"
                            className="w-full flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-green-500/10 hover:to-emerald-500/10 transition-all duration-200 group"
                            onClick={() => setUserDropdownOpen(false)}
                          >
                            <div className="p-2 rounded-lg bg-green-100 text-green-600 mr-3 group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
                              <DocumentTextIcon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <p className="font-medium truncate">
                                Polițele mele
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                Polițele achitate
                              </p>
                            </div>
                          </Link>

                          <Link
                            href="/oferte-salvate"
                            className="w-full flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-pink-500/10 hover:to-rose-500/10 transition-all duration-200 group"
                            onClick={() => setUserDropdownOpen(false)}
                          >
                            <div className="p-2 rounded-lg bg-pink-100 text-pink-600 mr-3 group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
                              <HeartIcon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <p className="font-medium truncate">
                                Oferte salvate
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                Ofertele favorite
                              </p>
                            </div>
                          </Link>

                          <Link
                            href="/notificari"
                            className="w-full flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-yellow-500/10 hover:to-amber-500/10 transition-all duration-200 group"
                            onClick={() => setUserDropdownOpen(false)}
                          >
                            <div className="p-2 rounded-lg bg-yellow-100 text-yellow-600 mr-3 group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
                              <EnvelopeIcon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <p className="font-medium truncate">
                                Setează notificări
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                Mesaje și alerte
                              </p>
                            </div>
                          </Link>

                          <Link
                            href="/modificare-parola"
                            className="w-full flex items-center px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-yellow-500/10 hover:to-amber-500/10 transition-all duration-200 group"
                            onClick={() => setUserDropdownOpen(false)}
                          >
                            <div className="p-2 rounded-lg bg-blue-100 text-blue-600 mr-3 group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
                              <ShieldCheckIcon className="h-4 w-4" />
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <p className="font-medium truncate">
                                Modificare parola
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                Modifică parola de acces
                              </p>
                            </div>
                          </Link>

                          <div className="border-t border-gray-100/70 my-1"></div>

                          <button
                            className="w-full flex items-center px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-all duration-200 group"
                            onClick={handleLogout}
                          >
                            <div className="p-2 rounded-lg bg-red-100 text-red-600 mr-3 group-hover:scale-110 transition-transform duration-200 flex-shrink-0">
                              <UserIcon className="h-4 w-4" />
                            </div>
                            <span className="font-medium truncate">
                              Deconectare
                            </span>
                          </button>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    {userDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                              <SparklesIcon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-gray-900">
                                Bine ai venit!
                              </p>
                              <p className="text-xs text-gray-500">
                                Alege opțiunea potrivită pentru tine
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="py-1">
                          <Link
                            href="/login"
                            className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200 group"
                            onClick={() => setAccountDropdownOpen(false)}
                          >
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mr-3">
                                <UserIcon className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">
                                  Am deja cont
                                </p>
                                <p className="text-xs text-gray-500">
                                  Conectează-te la contul existent
                                </p>
                              </div>
                            </div>
                            <ArrowRightIcon className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                          </Link>

                          <Link
                            href="/register"
                            className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200 group"
                            onClick={() => setAccountDropdownOpen(false)}
                          >
                            <div className="flex items-center">
                              <div className="w-8 h-8 bg-gradient-to-br from-accent to-accent-dark rounded-lg flex items-center justify-center mr-3">
                                <ShieldCheckIcon className="w-4 h-4 text-white" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">
                                  Nu am cont
                                </p>
                                <p className="text-xs text-gray-500">
                                  Creează un cont nou și cere ofertă
                                </p>
                              </div>
                            </div>
                            <ArrowRightIcon className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <MobileNavigation />
          </div>
        </nav>
      </header>

      {/* Backdrop for mobile menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Backdrop for user dropdown */}
      {userDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setUserDropdownOpen(false)}
        />
      )}

      {/* Backdrop for account dropdown */}
      {accountDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setAccountDropdownOpen(false)}
        />
      )}

      {/* Backdrop for services dropdown */}
      {servicesDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setServicesDropdownOpen(false)}
        />
      )}

      {/* Backdrop for insurance dropdown */}
      {insuranceDropdownOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setInsuranceDropdownOpen(false)}
        />
      )}
    </>
  );
};

export default Header;
