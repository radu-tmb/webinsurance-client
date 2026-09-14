import Link from 'next/link';
import React from 'react';

import useActiveRoute from '@/hooks/useActiveRoute';

interface MobileMenuSubItemProps {
  item: NavigationItem;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const MobileMenuSubItem: React.FC<MobileMenuSubItemProps> = ({
  item,
  setMobileMenuOpen,
}) => {
  const { isActiveRoute } = useActiveRoute();

  const InsuranceIcon = item.icon;
  const isInsuranceActive = isActiveRoute(item.href);

  return (
    <Link
      key={item.name}
      href={item.href}
      className={`flex items-center px-3 py-2 rounded-lg transition-all duration-200 group ${
        isInsuranceActive
          ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200'
          : 'hover:bg-gray-50 border border-transparent'
      }`}
      onClick={() => setMobileMenuOpen(false)}
    >
      <div
        className={`w-6 h-6 rounded-md flex items-center justify-center mr-2 transition-all duration-200 ${
          isInsuranceActive
            ? 'bg-gradient-to-r from-blue-500 to-indigo-600'
            : 'bg-gray-100 group-hover:bg-gray-200'
        }`}
      >
        <InsuranceIcon
          className={`w-3 h-3 ${
            isInsuranceActive
              ? 'text-white'
              : 'text-gray-600 group-hover:text-blue-600'
          }`}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p
          className={`font-medium text-xs ${
            isInsuranceActive
              ? 'text-blue-900'
              : 'text-gray-900 group-hover:text-blue-900'
          }`}
        >
          {item.name}
        </p>
        <p
          className={`text-xs ${
            isInsuranceActive
              ? 'text-blue-600'
              : 'text-gray-500 group-hover:text-blue-600'
          }`}
        >
          {item.description}
        </p>
      </div>

      {isInsuranceActive && (
        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0" />
      )}
    </Link>
  );
};

export default MobileMenuSubItem;
