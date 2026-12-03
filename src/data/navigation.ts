export interface PageRouteItem {
  id: string;
  title: string;
  shortLabel: string;
  href: string;
  description: string;
  featured?: boolean;
  badge?: string;
  iconName:
    | "book-open"
    | "baby"
    | "recycle"
    | "shield-check"
    | "trees"
    | "sparkles"
    | "hospital";
}

export const ALL_SEVEN_PAGES: PageRouteItem[] = [
  {
    id: "passport",
    title: "Green Baby Passport",
    shortLabel: "Passport",
    href: "/passport",
    description:
      "Enter your hospital-issued access code to view your baby’s tree ID, species, planting area and growth timeline.",
    featured: true,
    badge: "Most Visited",
    iconName: "shield-check",
  },
  {
    id: "hospitals",
    title: "Listed Hospitals",
    shortLabel: "Hospitals",
    href: "/hospitals",
    description:
      "Find participating hospitals by name or locality, get directions, or enquire about partnering with Green Beginning.",
    featured: true,
    badge: "Directory",
    iconName: "hospital",
  },
  {
    id: "parents-guide",
    title: "Parents Guide",
    shortLabel: "Parents Guide",
    href: "/parents-guide",
    description:
      "Searchable checklists for going home, everyday newborn routines and helpful questions for your hospital team.",
    iconName: "book-open",
  },
  {
    id: "baby-care",
    title: "Baby & Diaper Care",
    shortLabel: "Baby Care",
    href: "/baby-care",
    description:
      "Scannable essentials for diaper changes, gentle hygiene, choosing the right fit and care FAQs.",
    iconName: "baby",
  },
  {
    id: "safe-disposal",
    title: "Safe Diaper Disposal",
    shortLabel: "Safe Disposal",
    href: "/safe-disposal",
    description:
      "Illustrated step-by-step disposal guidance tailored separately for home routines and hospital protocols.",
    iconName: "recycle",
  },
  {
    id: "tree-journey",
    title: "Tree Plantation Details",
    shortLabel: "Tree Journey",
    href: "/tree-journey",
    description:
      "Explore species planted, general plantation areas, verified impact counts and seasonal care updates.",
    iconName: "trees",
  },
  {
    id: "nappee-diapers",
    title: "Nappee Baby Diapers",
    shortLabel: "Nappee",
    href: "/nappee-diapers",
    description:
      "Learn about Nappee Mysuru, view product and trial information, and share optional feedback on fit and comfort.",
    iconName: "sparkles",
  },
];

export const DESKTOP_NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Parents Guide", href: "/parents-guide" },
  { label: "Baby Care", href: "/baby-care" },
  { label: "Safe Disposal", href: "/safe-disposal" },
  { label: "Tree Journey", href: "/tree-journey" },
  { label: "Listed Hospitals", href: "/hospitals" },
  { label: "Nappee", href: "/nappee-diapers" },
];
