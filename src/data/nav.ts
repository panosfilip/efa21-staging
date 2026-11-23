export interface NavLink {
  label: string;
  href: string;
}
export interface NavGroup {
  label: string;
  id: string;
  /** One line under the group's name in the wide mega menu (UI string). */
  description: string;
  children: NavLink[];
}
export type NavItem = NavLink | NavGroup;

/** Primary navigation — the single source of truth for header, footer and sitemap. */
export const primaryNav: NavItem[] = [
  {
    label: 'Η Ένωση',
    id: 'nav-enosi',
    description: 'Ποιοι είμαστε, οι άνθρωποι και οι θέσεις της Ένωσης.',
    children: [
      { label: 'Ποιοι είμαστε', href: '/enosi/poioi-eimaste/' },
      { label: 'Οι άνθρωποί μας', href: '/enosi/anthropoi/' },
      { label: 'Οι θέσεις μας', href: '/enosi/theseis/' },
    ],
  },
  {
    label: 'Ο κλάδος',
    id: 'nav-klados',
    description: 'Ο κλάδος των φυλάκων αρχαιοτήτων, τα δικαιώματά του και η νομοθεσία.',
    children: [
      { label: 'Ο κλάδος μας', href: '/klados/' },
      { label: 'Επαγγελματικά δικαιώματα', href: '/klados/epaggelmatika-dikaiomata/' },
      { label: 'Νομοθεσία', href: '/klados/nomothesia/' },
    ],
  },
  {
    label: 'Ενημέρωση',
    id: 'nav-enimerosi',
    description: 'Ανακοινώσεις, άρθρα και δημοσιεύματα της Ένωσης.',
    children: [
      { label: 'Όλες οι δημοσιεύσεις', href: '/enimerosi/' },
      { label: 'Ανακοινώσεις', href: '/enimerosi/anakoinoseis/' },
      { label: 'Άρθρα και νέα', href: '/enimerosi/arthra-nea/' },
      { label: 'Δημοσιεύματα', href: '/enimerosi/dimosieumata/' },
    ],
  },
  { label: 'Πάμε μουσείο', href: '/pame-mouseio/' },
  { label: 'Επικοινωνία', href: '/epikoinonia/' },
];

export const isGroup = (item: NavItem): item is NavGroup => 'children' in item;
