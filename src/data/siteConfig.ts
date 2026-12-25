export interface NavItem {
  id: string;
  label: string;
  href: string;
  number: string;
  sectionAnchor?: string;
}

export const SITE_CONFIG = {
  brandName: "Royal Enfield",
  showcaseTitle: "Royal Enfield — Pure Motorcycling Digital Flagship",
  tagline: "MADE LIKE A GUN. PURE MOTORCYCLING.",
  foundedYear: 1901,
  priceVerificationDate: "2026-12-18",
  priceBaselineCity: "Chennai",
  officialSiteUrl: "https://www.royalenfield.com/in/en/",
  officialPricingUrl: "https://www.royalenfield.com/in/en/motorcycles/pricing-new/",
  officialConfiguratorUrl: "https://makeityours.royalenfield.com/configurator/",
  officialDealersUrl: "https://dealers.royalenfield.com/",
  officialSupportPhone: "1800 210 0007",
  officialSupportEmail: "support@royalenfield.com",
  garageCafeGoa: {
    name: "Royal Enfield Garage Café, Goa",
    address: "House #560, Villa Rodrigues, Arpora-Baga Creek Road, Arpora, Bardez, Goa 403516",
    phone: "9370918155",
    hours: "Monday – Sunday, 9:00 AM – 12:00 Midnight",
  },
  disclosure:
    "Independent architectural digital concept showcase & technical reference built on verified Royal Enfield India data. Not affiliated with, sponsored by, or endorsed by Royal Enfield / Eicher Motors Limited.",
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "/#home", number: "01", sectionAnchor: "home" },
  { id: "motorcycles", label: "Motorcycles", href: "/#motorcycles", number: "02", sectionAnchor: "motorcycles" },
  { id: "legacy", label: "Legacy", href: "/#legacy", number: "03", sectionAnchor: "legacy" },
  { id: "families", label: "Families", href: "/#families", number: "04", sectionAnchor: "families" },
  { id: "engineering", label: "Engineering", href: "/#engineering", number: "05", sectionAnchor: "engineering" },
  { id: "dispatches", label: "Dispatches", href: "/#dispatches", number: "06", sectionAnchor: "dispatches" },
  { id: "exchange", label: "Exchange", href: "/#exchange", number: "07", sectionAnchor: "exchange" },
  { id: "contact", label: "Contact", href: "/#contact", number: "08", sectionAnchor: "contact" },
];

export const ROUTE_LINKS = {
  models: "/models",
  compare: "/compare",
  pricing: "/pricing",
  dealers: "/dealers",
  ownership: "/ownership",
  experiences: "/experiences",
  archives: "/archives",
  legal: "/legal",
} as const;
