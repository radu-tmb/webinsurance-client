import { usePathname } from 'next/navigation';

const useActiveRoute = () => {
  const pathname = usePathname();

  const isActiveRoute = (href: string) => pathname === href;

  return { isActiveRoute };
};

export default useActiveRoute;
