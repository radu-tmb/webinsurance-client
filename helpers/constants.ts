import {
  BuildingOfficeIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  HeartIcon,
  HomeIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TruckIcon,
  UserIcon,
} from '@heroicons/react/24/outline';

export const mainNavigation: NavigationItem[] = [
  {
    name: 'Acasă',
    href: '/',
    icon: HomeIcon,
    description: 'Pagina principală',
  },
  {
    name: 'Asigurări',
    href: '#',
    icon: ShieldCheckIcon,
    description: 'Servicii de asigurare',
    isDropdown: true,
    children: [
      {
        name: 'ASIGURARE RCA',
        href: '/asigurare-rca',
        icon: TruckIcon,
        description: 'Asigurare obligatorie pentru vehicule',
      },
      {
        name: 'ASIGURARE TRAVEL',
        href: '/asigurare-travel',
        icon: GlobeAltIcon,
        description: 'Asigurare medicală pentru călătorii',
      },
      {
        name: 'ASIGURARE PAD',
        href: '/asigurare-pad',
        icon: HomeIcon,
        description: 'Asigurare obligatorie pentru locuințe',
      },
      {
        name: 'ASIGURARE FACULTATIVĂ LOCUINȚĂ',
        href: '/asigurare-facultativa-locuinta',
        icon: ShieldCheckIcon,
        description: 'Asigurare suplimentară pentru locuințe',
      },
    ],
  },
  {
    name: 'Contact',
    href: '/contact',
    icon: PhoneIcon,
    description: 'Contactează-ne',
  },
];

export const authItems: NavigationItem[] = [
  {
    name: 'Am deja cont',
    href: '/login',
    icon: UserIcon,
    iconContainerClassName: 'bg-gradient-to-r from-green-500 to-emerald-600',
    iconClassName: 'text-white',
    description: 'Conectează-te la contul existent',
  },
  {
    name: 'Nu am cont',
    href: '/register',
    icon: ShieldCheckIcon,
    iconContainerClassName: 'bg-gradient-to-r from-blue-500 to-indigo-600',
    iconClassName: 'text-white',
    description: 'Creează un cont nou și cere ofertă',
  },
];

export const userItems: NavigationItem[] = [
  {
    name: 'Date personale',
    href: '/profil',
    icon: UserIcon,
    description: 'Editează profilul tău',
  },
  {
    name: 'Polițele mele',
    href: '/politele-mele',
    icon: DocumentTextIcon,
    description: 'Polițele achitate',
  },
  {
    name: 'Oferte salvate',
    href: '/oferte-salvate',
    icon: HeartIcon,
    description: 'Ofertele tale favorite',
  },
  {
    name: 'Setează notificări',
    href: '/notificari',
    icon: EnvelopeIcon,
    description: 'Mesajele tale',
  },
  {
    name: 'Modificare parola',
    href: '/modificare-parola',
    icon: ShieldCheckIcon,
    description: 'Modifică parola de acces',
  },
];
