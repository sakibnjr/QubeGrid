import { FONT_OPTIONS } from '@/app/_constants/defaults';
import type { FieldConfig, TabKey } from '@/app/_types/theme';

export const TAB_FORM_SCHEMAS: Record<TabKey, FieldConfig[]> = {
  general: [
    {
      name: 'storeName',
      type: 'text',
      label: 'Store name',
      placeholder: 'Northline',
      description: 'Displayed in the header wordmark and footer.',
    },
    {
      name: 'primaryColor',
      type: 'color',
      label: 'Primary color',
      description: 'Used for primary buttons, announcement bar, and key accents.',
    },
    {
      name: 'secondaryColor',
      type: 'color',
      label: 'Secondary color',
      description: 'Used for badges, highlights, and secondary links.',
    },
    {
      name: 'font',
      type: 'select',
      label: 'Typography',
      description: 'Applied across all storefront headings and body text.',
      options: FONT_OPTIONS.map((font) => ({
        label: `${font.label} (${font.category})`,
        value: font.id,
      })),
    },
  ],
  header: [
    {
      name: 'logoUrl',
      type: 'image',
      label: 'Logo image',
      placeholder: 'https://example.com/logo.png',
      description: 'Leave blank to display your store name as a text wordmark.',
    },
    {
      name: 'showAnnouncementBar',
      type: 'switch',
      label: 'Show announcement bar',
      description: 'Display a top banner above the main navigation.',
    },
    {
      name: 'announcementText',
      type: 'text',
      label: 'Announcement message',
      placeholder: 'Free shipping on orders over $90',
    },
    {
      name: 'navItems',
      type: 'nav-items',
      label: 'Navigation menu items',
      description: 'Links shown in the storefront header navigation.',
    },
  ],
  hero: [
    {
      name: 'enabled',
      type: 'switch',
      label: 'Show hero section',
      description: 'Toggle visibility of the hero banner in the storefront.',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      placeholder: 'Quiet objects built for daily use.',
    },
    {
      name: 'subheading',
      type: 'textarea',
      label: 'Subheading',
      placeholder: 'Describe your featured collection or seasonal launch.',
      rows: 3,
    },
    {
      name: 'backgroundImageUrl',
      type: 'image',
      label: 'Background image',
      placeholder: 'https://images.unsplash.com/...',
      description: 'Paste an image URL or upload a local file for instant preview.',
    },
    {
      name: 'buttonText',
      type: 'text',
      label: 'Button text',
      placeholder: 'Shop the collection',
    },
    {
      name: 'buttonUrl',
      type: 'text',
      label: 'Button URL',
      placeholder: '#featured-products',
    },
  ],
  featuredProducts: [
    {
      name: 'enabled',
      type: 'switch',
      label: 'Show featured products',
      description: 'Toggle visibility of the featured product grid.',
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Section heading',
      placeholder: 'Featured Objects',
    },
    {
      name: 'productCount',
      type: 'number',
      label: 'Products to display',
      description: 'Maximum number of selected products shown in the grid.',
      min: 1,
      max: 8,
    },
    {
      name: 'selectedProductIds',
      type: 'product-picker',
      label: 'Select products',
      description: 'Choose products from the catalog to feature in this section.',
    },
  ],
  footer: [
    {
      name: 'description',
      type: 'textarea',
      label: 'Footer description',
      placeholder: 'Short brand overview shown in the footer.',
      rows: 3,
    },
    {
      name: 'socialLinks',
      type: 'social-links',
      label: 'Social media links',
      description: 'Connect your storefront social profiles.',
    },
    {
      name: 'copyrightText',
      type: 'text',
      label: 'Copyright text',
      placeholder: '© 2026 Northline. All rights reserved.',
    },
  ],
};
