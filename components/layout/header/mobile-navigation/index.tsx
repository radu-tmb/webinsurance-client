import MobileMenuItem from './MobileMenuItem';
import {
  Bars3Icon,
  HomeIcon,
  UserIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { useState } from 'react';

import { useAuth, useLogout } from '@e30alex/insuretech-insurance-core-client';
import { authItems, mainNavigation, userItems } from '@/helpers/constants';

const MobileMenuTabs = {
  Navigation: 'navigation',
  Account: 'account',
};

const MobileNavigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileMenuTab, setMobileMenuTab] = useState(MobileMenuTabs.Navigation);

  const { isAuthenticated, refreshAuthState } = useAuth();

  const { logout } = useLogout();

  const handleLogout = () => {
    logout();
    refreshAuthState();
  };

  return (
    <>
      <div className="lg:hidden">
        <button
          type="button"
          className="inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="sr-only">Deschide meniul principal</span>
          {mobileMenuOpen ? (
            <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
          ) : (
            <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100 transform transition-all duration-300 ease-in-out overflow-hidden ${
          mobileMenuOpen
            ? 'opacity-100 visible max-h-[calc(100vh-12rem)]'
            : 'opacity-0 invisible max-h-0'
        }`}
      >
        {/* Mobile Menu Tabs */}
        <div className="flex border-b border-gray-200 bg-gray-50">
          <button
            onClick={() => setMobileMenuTab(MobileMenuTabs.Navigation)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-all duration-200 ${
              mobileMenuTab === 'navigation'
                ? 'text-blue-600 bg-white border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <span className="flex items-center justify-center">
              <HomeIcon className="w-4 h-4 mr-2" />
              Navigație
            </span>
          </button>

          <button
            onClick={() => setMobileMenuTab(MobileMenuTabs.Account)}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-all duration-200 ${
              mobileMenuTab === 'account'
                ? 'text-blue-600 bg-white border-b-2 border-blue-600'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <span className="flex items-center justify-center">
              <UserIcon className="w-4 h-4 mr-2" />
              Contul meu
            </span>
          </button>
        </div>

        {/* Menu Content */}
        <div className="px-4 py-4 space-y-4 max-h-[calc(100vh-14rem)] overflow-y-auto pb-20">
          {/* Navigation Tab Content */}
          {mobileMenuTab === 'navigation' && (
            <div className="animate-in slide-in-from-left-2 duration-200">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
                Navigare
              </h3>

              <div className="space-y-2">
                {mainNavigation.map((item, index) => (
                  <MobileMenuItem
                    key={index}
                    item={item}
                    setMobileMenuOpen={setMobileMenuOpen}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Account Tab Content */}
          {mobileMenuTab === 'account' && (
            <div className="animate-in slide-in-from-right-2 duration-200">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-1">
                {isAuthenticated ? 'Contul meu' : 'Autentificare'}
              </h3>

              <div className="space-y-2">
                {!isAuthenticated ? (
                  <>
                    {authItems.map((item, index) => (
                      <MobileMenuItem
                        key={index}
                        item={item}
                        setMobileMenuOpen={setMobileMenuOpen}
                        hasArrow
                      />
                    ))}
                  </>
                ) : (
                  <>
                    {userItems.map((item, index) => (
                      <MobileMenuItem
                        key={index}
                        item={item}
                        setMobileMenuOpen={setMobileMenuOpen}
                      />
                    ))}

                    <button
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center w-full px-3 py-3 rounded-xl bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 hover:from-red-100 hover:to-pink-100 transition-all duration-200 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-red-500 to-pink-600 flex items-center justify-center mr-3">
                        <UserIcon className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <p className="font-medium text-sm text-red-900">
                          Deconectare
                        </p>
                        <p className="text-xs text-red-600">Ieși din cont</p>
                      </div>
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MobileNavigation;
