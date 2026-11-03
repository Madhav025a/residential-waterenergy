// Destinations on the existing waterenergy.com site.
const BASE = "https://waterenergy.com";

export const LOGO_URL = `${BASE}/wp-content/uploads/2021/03/water-energy-logo.png`;
export const PRODUCT_IMAGE_URL = `${BASE}/wp-content/uploads/2021/04/storm_deluxe_new-800x800-1.png`;
export const PRODUCT_IMAGE_ALT_URL = `${BASE}/wp-content/uploads/2021/05/storm_deluxe_new2.png`;
export const STORM_DELUXE_URL = `${BASE}/product/storm-deluxe/`;
export const SHOP_URL = `${BASE}/shop/`;

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  { label: "Home", href: `${BASE}/` },
  {
    label: "Ozone",
    href: `${BASE}/what-is-ozone/`,
    children: [
      { label: "What is Ozone", href: `${BASE}/what-is-ozone/` },
      { label: "What is Ozone Laundry", href: `${BASE}/what-is-ozone-laundry/` },
      { label: "Benefits of the Storm", href: `${BASE}/benefits-of-the-storm/` },
      { label: "Secrets to Success", href: `${BASE}/secrets-to-success/` },
      { label: "Genesis", href: `${BASE}/genesis/` },
    ],
  },
  {
    label: "Products",
    href: SHOP_URL,
    children: [
      { label: "Residential – Storm Deluxe", href: STORM_DELUXE_URL },
      { label: "Commercial – Storm OPL Deluxe", href: `${BASE}/product/storm-opl-deluxe/` },
    ],
  },
  {
    label: "Support",
    href: `${BASE}/customer-support/`,
    children: [
      { label: "Customer Support", href: `${BASE}/customer-support/` },
      { label: "Installation Tips", href: `${BASE}/installation-tips/` },
    ],
  },
  { label: "Checkout", href: `${BASE}/checkout/` },
  { label: "Blog", href: `${BASE}/blog/` },
];

export const FOOTER_LINKS = {
  Products: [
    { label: "Storm Deluxe (Residential)", href: STORM_DELUXE_URL },
    { label: "Storm OPL Deluxe (Commercial)", href: `${BASE}/product/storm-opl-deluxe/` },
    { label: "Shop", href: SHOP_URL },
  ],
  Learn: [
    { label: "What is Ozone", href: `${BASE}/what-is-ozone/` },
    { label: "What is Ozone Laundry", href: `${BASE}/what-is-ozone-laundry/` },
    { label: "Benefits of the Storm", href: `${BASE}/benefits-of-the-storm/` },
    { label: "Blog", href: `${BASE}/blog/` },
  ],
  Support: [
    { label: "Customer Support", href: `${BASE}/customer-support/` },
    { label: "Installation Tips", href: `${BASE}/installation-tips/` },
    { label: "My Account", href: `${BASE}/my-account/` },
    { label: "Privacy Policy", href: `${BASE}/privacy` },
  ],
};
