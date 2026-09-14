import MobileMenuSubItem from './MobileMenuSubItem';
import { ArrowRightIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import React, { useState } from 'react';

import useActiveRoute from '@/hooks/useActiveRoute';

interface MobileMenuItemProps {
  item: NavigationItem;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  hasArrow?: boolean;
}

const MobileMenuItem: React.FC<MobileMenuItemProps> = ({
  item,
  setMobileMenuOpen,
  hasArrow,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { isActiveRoute } = useActiveRoute();

  const Icon = item.icon;

  const toggleDropdown = () => {
    setDropdownOpen(prev => !prev);
  };

  return (
    <>
      {item.isDropdown ? (
        <div>
          <button
            onClick={toggleDropdown}
            className={`flex items-center w-full px-3 py-3 rounded-xl transition-all duration-200 group ${
              dropdownOpen
                ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200'
                : 'hover:bg-gray-50 border border-transparent'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-all duration-200 ${item.iconClassName ? item.iconClassName : ''} ${
                dropdownOpen
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}
            >
              <Icon
                className={`w-4 h-4  ${
                  dropdownOpen
                    ? 'text-white'
                    : 'text-gray-600 group-hover:text-blue-600'
                }`}
              />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p
                className={`font-medium text-sm ${
                  dropdownOpen
                    ? 'text-blue-900'
                    : 'text-gray-900 group-hover:text-blue-900'
                }`}
              >
                {item.name}
              </p>
              <p
                className={`text-xs ${
                  dropdownOpen
                    ? 'text-blue-600'
                    : 'text-gray-500 group-hover:text-blue-600'
                }`}
              >
                {item.description}
              </p>
            </div>

            <ChevronDownIcon
              className={`w-4 h-4 transition-transform duration-200 ${
                dropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Insurance Dropdown Items */}
          {dropdownOpen && (
            <div className="ml-4 mt-2 space-y-1">
              {item.children?.map((childItem, index) => (
                <MobileMenuSubItem
                  key={index}
                  item={childItem}
                  setMobileMenuOpen={setMobileMenuOpen}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        <Link
          key={item.name}
          href={item.href}
          className={`flex items-center px-3 py-3 rounded-xl transition-all duration-200 group ${
            isActiveRoute(item.href)
              ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200'
              : 'hover:bg-gray-50 border border-transparent'
          }`}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-all duration-200 ${
              isActiveRoute(item.href)
                ? 'bg-gradient-to-r from-blue-500 to-indigo-600'
                : item.iconContainerClassName
                  ? item.iconContainerClassName
                  : 'bg-gray-100 group-hover:bg-gray-200'
            }`}
          >
            <Icon
              className={`w-4 h-4 ${
                isActiveRoute(item.href)
                  ? 'text-white'
                  : item.iconClassName
                    ? item.iconClassName
                    : 'text-gray-600 group-hover:text-blue-600'
              }`}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p
              className={`font-medium text-sm ${
                isActiveRoute(item.href)
                  ? 'text-blue-900'
                  : 'text-gray-900 group-hover:text-blue-900'
              }`}
            >
              {item.name}
            </p>
            <p
              className={`text-xs ${
                isActiveRoute(item.href)
                  ? 'text-blue-600'
                  : 'text-gray-500 group-hover:text-blue-600'
              }`}
            >
              {item.description}
            </p>
          </div>

          {hasArrow ? (
            <ArrowRightIcon className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors flex-shrink-0" />
          ) : null}

          {isActiveRoute(item.href) && (
            <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
          )}
        </Link>
      )}
    </>
  );
};

export default MobileMenuItem;
