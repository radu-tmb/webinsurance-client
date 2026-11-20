import {
  BriefcaseIcon,
  DocumentTextIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  HeartIcon,
  HomeIcon,
  LifebuoyIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';

import CarIcon from '@/components/icons/CarIcon';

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
        icon: CarIcon,
        description: 'Asigurare obligatorie pentru vehicule',
      },
      {
        name: 'ASIGURARE CASCO',
        href: '/asigurare-casco',
        icon: WrenchScrewdriverIcon,
        description: 'Asigurare facultativă pentru vehicule',
      },
      {
        name: 'ASIGURARE ASISTENȚĂ RUTIERĂ',
        href: '/asigurare-asistenta-rutiera',
        icon: LifebuoyIcon,
        description: 'Tractare și depanare 24/7',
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
      {
        name: 'ASIGURARE MALPRAXIS',
        href: '/asigurare-malpraxis',
        icon: BriefcaseIcon,
        description: 'Răspundere civilă profesională pentru personal medical',
      },
    ],
  },
  {
    name: 'Import Auto WEBCAR.eu',
    href: '/solutii-webcar',
    icon: CarIcon,
    description: 'Import Auto WEBCAR.eu',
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
    name: 'Intră în cont',
    href: '/login',
    icon: UserIcon,
    iconContainerClassName: 'bg-primary',
    iconClassName: 'text-white',
    description: 'Conectează-te la contul existent',
  },
  {
    name: 'Creează cont',
    href: '/register',
    icon: ShieldCheckIcon,
    iconContainerClassName: 'bg-accent',
    iconClassName: 'text-primary',
    description: 'Creează un cont nou și cere ofertă',
  },
];

export const WEBCAR_SITE_URL = 'https://www.webcar.eu/ro-ro';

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
