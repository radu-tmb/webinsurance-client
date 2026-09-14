interface NavigationItem {
  name: string;
  href: string;
  icon: React.ForwardRefExoticComponent<
    Omit<React.SVGProps<SVGSVGElement>, 'ref'> & {
      title?: string;
      titleId?: string;
    } & React.RefAttributes<SVGSVGElement>
  >;
  iconContainerClassName?: string;
  iconClassName?: string;
  description: string;
  isDropdown?: boolean;
  children?: NavigationItem[];
}
