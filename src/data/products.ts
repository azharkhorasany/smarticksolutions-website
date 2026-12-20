export interface MenuItem {
  /** Name of an icon in MENU_ICONS. */
  icon?: string;
  label: string;
  href: string;
}

export interface MenuGroup {
  /** Name of an icon in MENU_ICONS (shown beside linked headings and single pages). */
  icon?: string;
  label: string;
  /** Page for the group heading itself. Leave out when the heading is only a label. */
  href?: string;
  /** Pages inside the group. */
  items?: MenuItem[];
}

export interface MenuProduct {
  label: string;
  href: string;
  description: string;
  groups: MenuGroup[];
}

/**
 * Products menu: product -> group -> page.
 * One source of truth for the header (desktop and mobile), the features index
 * and the SafeCareHub sub-navigation.
 */
export const PRODUCT_MENU: MenuProduct[] = [
  {
    label: 'Smartick SafeCareHub',
    href: '/safecarehub',
    description: 'Your door, register and collections, for nurseries and clubs.',
    groups: [
      {
        icon: 'users',
        label: 'Staff Management',
        href: '/safecarehub/staff-management',
        items: [
          { icon: 'calendar', label: 'Staff Rotas', href: '/safecarehub/staff-rotas' },
          { icon: 'bell', label: 'Staff Alerts', href: '/safecarehub/staff-alerts' },
        ],
      },
      {
        icon: 'smile',
        label: 'Children Management',
        href: '/safecarehub/children-management',
        items: [{ icon: 'shield', label: 'Verified Children Collection', href: '/safecarehub/verified-children-collection' }],
      },
      { icon: 'id', label: 'Visitor Management', href: '/safecarehub/visitor-management' },
      { icon: 'fire', label: 'Fire Drills and Evacuations', href: '/safecarehub/fire-drills-and-evacuations' },
      { icon: 'link', label: 'Parent Links', href: '/safecarehub/parent-links' },
      { icon: 'chart', label: 'Attendance & Reports', href: '/safecarehub/attendance-and-reports' },
      { icon: 'document', label: 'Universal Credit Receipts', href: '/safecarehub/uc-receipts' },
      { icon: 'pin', label: 'School Run', href: '/safecarehub/school-run' },
    ],
  },
  {
    label: 'Smartick SafeGate',
    href: '/safegate',
    description: 'A sign-in and sign-out gate, for software companies.',
    groups: [
      { label: 'Staff', items: [{ icon: 'key', label: 'Safe Staff Access', href: '/safegate/safe-staff-access' }] },
      {
        label: 'Children',
        items: [
          { icon: 'smile', label: 'Safe Children Access', href: '/safegate/safe-children-access' },
          { icon: 'shield', label: 'Verified Children Collection', href: '/safegate/verified-children-collection' },
        ],
      },
      {
        label: 'Visitors',
        items: [
          { icon: 'id', label: 'Safe Visitor Access', href: '/safegate/safe-visitor-access' },
          { icon: 'ticket', label: 'Visitor Temporary Pass', href: '/safegate/visitor-temporary-pass' },
        ],
      },
      { label: 'Sign In Kiosks', items: [{ icon: 'swatch', label: 'Custom Kiosk Themes', href: '/safegate/custom-kiosk-themes' }] },
    ],
  },
];

export const SAFECAREHUB_DEMO_URL = '/contact?topic=safecarehub';
export const SAFEGATE_ACCESS_URL = '/contact?topic=safegate';
export const SAFECAREHUB_SIGNIN_URL = 'https://safecarehub.smarticksolutions.co.uk';
