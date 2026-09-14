import {
  ArrowRightIcon,
  ChevronDownIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';

import useActiveRoute from '@/hooks/useActiveRoute';

interface DesktopNavigationItemProps {
  item: NavigationItem;
}

const DesktopNavigationItem: React.FC<DesktopNavigationItemProps> = ({
  item,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { isActiveRoute } = useActiveRoute();

  const toggleDropdown = () => {
    setDropdownOpen(prev => !prev);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownOpen]);

  const Icon = item.icon;

  return (
    <>
      {item.isDropdown ? (
        <div key={item.name} className="relative" ref={dropdownRef}>
          <button
            onClick={toggleDropdown}
            className={`group relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 inline-flex items-center space-x-2 whitespace-nowrap ${
              dropdownOpen
                ? 'text-blue-600 bg-blue-50 border border-blue-200'
                : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.name}</span>
            <ChevronDownIcon
              className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Insurance Dropdown */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                    <ShieldCheckIcon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Servicii de asigurare
                    </p>
                    <p className="text-xs text-gray-500">
                      Alege tipul de asigurare dorit
                    </p>
                  </div>
                </div>
              </div>
              <div className="py-1">
                {item.children?.map(insuranceItem => {
                  const InsuranceIcon = insuranceItem.icon;

                  return (
                    <Link
                      key={insuranceItem.name}
                      href={insuranceItem.href}
                      className="flex items-center justify-between px-4 py-3 text-sm text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200 group"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                          <InsuranceIcon className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {insuranceItem.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {insuranceItem.description}
                          </p>
                        </div>
                      </div>
                      <ArrowRightIcon className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div key={item.name} className="relative">
          <Link
            href={item.href}
            className={`group relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 inline-flex items-center space-x-2 whitespace-nowrap ${
              isActiveRoute(item.href)
                ? 'text-blue-600 bg-blue-50 border border-blue-200'
                : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
            }`}
          >
            <Icon className="w-4 h-4" />
            <span>{item.name}</span>
          </Link>
        </div>
      )}
    </>
  );
};

export default DesktopNavigationItem;
