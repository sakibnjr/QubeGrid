import type {
  FontOption,
  Product,
  SectionKey,
  SocialPlatform,
  TabKey,
  ThemeConfig,
} from '@/app/_types/theme';

export const FONT_OPTIONS: FontOption[] = [
  {
    id: 'inter',
    label: 'Inter',
    category: 'Sans-serif',
    cssVariable: '--font-inter',
  },
  {
    id: 'plus-jakarta',
    label: 'Plus Jakarta Sans',
    category: 'Geometric',
    cssVariable: '--font-plus-jakarta',
  },
  {
    id: 'dm-sans',
    label: 'DM Sans',
    category: 'Clean Sans',
    cssVariable: '--font-dm-sans',
  },
  {
    id: 'playfair',
    label: 'Playfair Display',
    category: 'Editorial Serif',
    cssVariable: '--font-playfair',
  },
  {
    id: 'space-grotesk',
    label: 'Space Grotesk',
    category: 'Modern Display',
    cssVariable: '--font-space-grotesk',
  },
];

export const COLOR_SWATCHES = [
  '#18181b',
  '#1e3a5f',
  '#14532d',
  '#7c2d12',
  '#9f1239',
  '#c2410c',
  '#0f766e',
  '#4f46e5',
];

export const SOCIAL_PLATFORM_OPTIONS: Array<{
  value: SocialPlatform;
  label: string;
}> = [
  { value: 'instagram', label: 'Instagram' },
  { value: 'twitter', label: 'X / Twitter' },
  { value: 'facebook', label: 'Facebook' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'linkedin', label: 'LinkedIn' },
];

export const TAB_ITEMS: Array<{ key: TabKey; label: string }> = [
  { key: 'general', label: 'General' },
  { key: 'header', label: 'Header' },
  { key: 'hero', label: 'Hero Section' },
  { key: 'featuredProducts', label: 'Featured Products' },
  { key: 'footer', label: 'Footer' },
];

export const SECTION_LABELS: Record<SectionKey, string> = {
  header: 'Header',
  hero: 'Hero Section',
  featuredProducts: 'Featured Products',
  footer: 'Footer',
};

export const PREDEFINED_PRODUCTS: Product[] = [
  {
    id: 'prod-ceramic-pour-over',
    name: 'Matte Ceramic Pour-Over Set',
    category: 'Kitchen',
    price: 68,
    imageUrl:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
    badge: 'Bestseller',
  },
  {
    id: 'prod-linen-tote',
    name: 'Heavyweight Washed Linen Tote',
    category: 'Carry',
    price: 54,
    compareAtPrice: 68,
    imageUrl:
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
  },
  {
    id: 'prod-desk-lamp',
    name: 'Brushed Steel Desk Lamp',
    category: 'Lighting',
    price: 145,
    imageUrl:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-merino-beanie',
    name: 'Ribbed Merino Wool Beanie',
    category: 'Apparel',
    price: 42,
    imageUrl:
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-minimal-watch',
    name: 'Field Watch 38mm | Slate',
    category: 'Accessories',
    price: 210,
    imageUrl:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    badge: 'New',
  },
  {
    id: 'prod-leather-wallet',
    name: 'Vegetable-Tanned Card Holder',
    category: 'Carry',
    price: 64,
    imageUrl:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'prod-studio-headphones',
    name: 'Wireless Studio Headphones',
    category: 'Audio',
    price: 249,
    compareAtPrice: 289,
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    badge: 'Sale',
  },
  {
    id: 'prod-amber-candle',
    name: 'Cedar & Vetiver Soy Candle',
    category: 'Home',
    price: 36,
    imageUrl:
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80',
  },
];

export const DEFAULT_THEME: ThemeConfig = {
  general: {
    storeName: 'Northline',
    primaryColor: '#18181b',
    secondaryColor: '#c2410c',
    font: 'plus-jakarta',
  },
  header: {
    logoUrl: '',
    showAnnouncementBar: true,
    announcementText: 'Complimentary standard shipping on orders over $90',
    navItems: [
      { id: 'nav-1', label: 'New Arrivals', href: '#new' },
      { id: 'nav-2', label: 'Home Goods', href: '#home' },
      { id: 'nav-3', label: 'Carry', href: '#carry' },
      { id: 'nav-4', label: 'Journal', href: '#journal' },
    ],
  },
  hero: {
    enabled: true,
    heading: 'Quiet objects built for daily use.',
    subheading:
      'Small-batch homeware, lighting, and everyday carry designed to age well over years of use.',
    backgroundImageUrl:
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1600&q=80',
    buttonText: 'Shop the collection',
    buttonUrl: '#featured-products',
  },
  featuredProducts: {
    enabled: true,
    heading: 'Featured Objects',
    productCount: 4,
    selectedProductIds: [
      'prod-ceramic-pour-over',
      'prod-linen-tote',
      'prod-desk-lamp',
      'prod-minimal-watch',
      'prod-leather-wallet',
      'prod-amber-candle',
    ],
  },
  footer: {
    description:
      'Independent goods store focused on durable materials, honest pricing, and understated design.',
    socialLinks: [
      {
        id: 'soc-1',
        platform: 'instagram',
        url: 'https://instagram.com/northline.store',
      },
      {
        id: 'soc-2',
        platform: 'twitter',
        url: 'https://x.com/northlinestore',
      },
      {
        id: 'soc-3',
        platform: 'youtube',
        url: 'https://youtube.com/@northlinestore',
      },
    ],
    copyrightText: '© 2026 Northline. All rights reserved.',
  },
  sectionOrder: ['header', 'hero', 'featuredProducts', 'footer'],
};
