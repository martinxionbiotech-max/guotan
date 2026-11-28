import type { SiteConfig } from './site-config';

export const site: SiteConfig = {
  siteKey: 'main',
  name: 'Charcoal Hub',
  shortName: 'Charcoal Hub',
  description:
    'Coconut shell charcoal supplier for global B2B buyers — hookah, BBQ and private-label charcoal from Chinese manufacturers, with published verification status.',
  nav: [
    { label: 'Products', href: '/products/' },
    { label: 'Private Label', href: '/private-label/' },
    { label: 'Testing', href: '/testing/' },
    { label: 'Packaging', href: '/packaging/' },
    { label: 'Manufacturing', href: '/manufacturing/' },
    { label: 'Knowledge', href: '/knowledge/' },
    { label: 'About', href: '/about/' },
    { label: 'Request a Quote', href: '/request-quote/' },
  ],
  /* Cross-site network: rendered as a dropdown in the nav and a column in the footer. */
  network: [
    { label: 'Product Database', href: 'https://data.chinacharcoalhub.com/', desc: 'Product records & specification data', external: true },
    { label: 'Manufacturer Profiles', href: 'https://manufacturer.chinacharcoalhub.com/', desc: 'Supplier qualification & verification', external: true },
    { label: 'Test Methodologies', href: 'https://testing.chinacharcoalhub.com/', desc: 'How charcoal quality is measured', external: true },
    { label: 'Knowledge Hub', href: 'https://knowledge.chinacharcoalhub.com/', desc: 'Buyer guides & sourcing education', external: true },
  ],
  footerCols: [
    {
      title: 'Products',
      links: [
        { label: 'Coconut Shell Charcoal', href: '/products/coconut-shell-charcoal/' },
        { label: 'Hookah Charcoal', href: '/products/hookah-charcoal/' },
        { label: 'BBQ Charcoal', href: '/products/bbq-charcoal/' },
        { label: 'Bamboo Charcoal', href: '/products/bamboo-charcoal/' },
        { label: 'All Products', href: '/products/' },
        { label: 'Charcoal Cube Sizes', href: '/charcoal-cube-sizes/' },
        { label: 'Coconut vs Bamboo', href: '/coconut-shell-vs-bamboo-charcoal/' },
      ],
    },
    {
      title: 'Sourcing',
      links: [
        { label: 'Private Label', href: '/private-label/' },
        { label: 'OEM', href: '/oem/' },
        { label: 'Manufacturing', href: '/manufacturing/' },
        { label: 'Export', href: '/export/' },
        { label: 'Request Samples', href: '/request-sample/' },
        { label: 'Applications', href: '/applications/' },
      ],
    },
    {
      title: 'Quality & Data',
      links: [
        { label: 'Testing', href: '/testing/' },
        { label: 'Packaging', href: '/packaging/' },
        { label: 'Compliance', href: '/compliance/' },
        { label: 'Specifications', href: '/products/' },
        { label: 'Supplier Directory', href: '/suppliers/' },
        { label: 'Charcoal Glossary', href: '/charcoal-glossary/' },
      ],
    },
    {
      title: 'Hub Network',
      links: [
        { label: 'Product Database', href: 'https://data.chinacharcoalhub.com/', external: true },
        { label: 'Manufacturer Profiles', href: 'https://manufacturer.chinacharcoalhub.com/', external: true },
        { label: 'Test Methodologies', href: 'https://testing.chinacharcoalhub.com/', external: true },
        { label: 'Knowledge Hub', href: 'https://knowledge.chinacharcoalhub.com/', external: true },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Contact', href: '/contact/' },
        { label: 'Editorial & Data Standards', href: '/editorial-standards/' },
        { label: 'Knowledge', href: '/knowledge/' },
        { label: 'Request a Quote', href: '/request-quote/' },
        { label: 'Compliance', href: '/compliance/' },
        { label: 'Privacy Policy', href: '/privacy/' },
        { label: 'Terms of Use', href: '/terms/' },
      ],
    },
  ],
};
