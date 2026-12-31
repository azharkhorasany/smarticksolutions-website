export const SITE = {
  name: "Smartick Solutions Ltd",
  titleSuffix: "Smartick Solutions",
  tagline: "Smart Technology. Real Results.",
  description:
    "Smartick Solutions makes SafeCareHub, a safeguarding platform for childcare centres, nurseries, clubs and tuition centres, and SafeGate, a sign-in and sign-out gate for software companies. Hosted in the UK.",
  url: "https://smarticksolutions.co.uk",
  email: "hello@smarticksolutions.co.uk",
  linkedin: "https://www.linkedin.com/company/smartick-solutions-ltd",
  registered: "Registered in England & Wales",
  /** Registered office, which company websites must show. */
  address: "Hare House, 732 Whittingham Lane, Preston, United Kingdom, PR3 2JJ",
  ogImage: "/og-image.png",
  /** Google Analytics measurement ID. Used only after the visitor accepts cookies. */
  gaId: "G-9D6K03NGNP",
};

export interface NavLink {
  label: string;
  href: string;
  /** Opens the Products mega-menu (see PRODUCT_MENU in src/data/products.ts). */
  megaMenu?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Products", href: "/safecarehub", megaMenu: true },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
