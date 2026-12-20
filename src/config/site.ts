export const SITE = {
  name: "Smartick Solutions Ltd",
  titleSuffix: "Smartick Solutions",
  tagline: "Smart Technology. Real Results.",
  description:
    "Smartick Solutions makes SafeCareHub, a safeguarding platform for nurseries and children's clubs, and SafeGate, a sign-in and sign-out gate for software companies. Hosted in the UK.",
  url: "https://smarticksolutions.co.uk",
  email: "hello@smarticksolutions.co.uk",
  linkedin: "https://www.linkedin.com/company/smartick-solutions-ltd",
  registered: "Registered in England & Wales",
  ogImage: "/og-image.png",
};

export interface NavLink {
  label: string;
  href: string;
  /** Opens the Products mega-menu (see PRODUCT_MENU in src/data/products.ts). */
  megaMenu?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: "Products", href: "/safecarehub", megaMenu: true },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
