import DesktopNavigationItem from './DesktopNavigationItem';
import React from 'react';

import { mainNavigation } from '@/helpers/constants';

const DesktopNavigation: React.FC = () => {
  return (
    <div className="hidden lg:flex lg:items-center lg:space-x-1">
      {mainNavigation.map((item, index) => (
        <DesktopNavigationItem key={index} item={item} />
      ))}
    </div>
  );
};

export default DesktopNavigation;
