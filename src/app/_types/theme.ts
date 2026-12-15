export type FontId =
  | 'inter'
  | 'plus-jakarta'
  | 'dm-sans'
  | 'playfair'
  | 'space-grotesk';

export type PreviewMode = 'desktop' | 'tablet' | 'mobile';

export type TabKey =
  | 'general'
  | 'header'
  | 'hero'
  | 'featuredProducts'
  | 'footer';

export type SectionKey = 'header' | 'hero' | 'featuredProducts' | 'footer';

export type SocialPlatform =
  | 'instagram'
  | 'twitter'
  | 'facebook'
  | 'youtube'
  | 'tiktok'
  | 'linkedin';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  imageUrl: string;
  badge?: string;
}

export interface GeneralSettings {
  storeName: string;
  primaryColor: string;
  secondaryColor: string;
  font: FontId;
}

export interface HeaderSettings {
  logoUrl: string;
  navItems: NavItem[];
  showAnnouncementBar: boolean;
  announcementText: string;
}

export interface HeroSettings {
  enabled: boolean;
  heading: string;
  subheading: string;
  backgroundImageUrl: string;
  buttonText: string;
  buttonUrl: string;
}

export interface FeaturedProductsSettings {
  enabled: boolean;
  heading: string;
  productCount: number;
  selectedProductIds: string[];
}

export interface FooterSettings {
  description: string;
  socialLinks: SocialLink[];
  copyrightText: string;
}

export interface ThemeConfig {
  general: GeneralSettings;
  header: HeaderSettings;
  hero: HeroSettings;
  featuredProducts: FeaturedProductsSettings;
  footer: FooterSettings;
  sectionOrder: SectionKey[];
}

export interface FontOption {
  id: FontId;
  label: string;
  category: string;
  cssVariable: string;
}

export interface SelectOption {
  label: string;
  value: string;
}

interface BaseFieldConfig {
  name: string;
  label: string;
  description?: string;
}

export interface TextFieldConfig extends BaseFieldConfig {
  type: 'text';
  placeholder?: string;
}

export interface TextareaFieldConfig extends BaseFieldConfig {
  type: 'textarea';
  placeholder?: string;
  rows?: number;
}

export interface ColorFieldConfig extends BaseFieldConfig {
  type: 'color';
}

export interface SelectFieldConfig extends BaseFieldConfig {
  type: 'select';
  options: SelectOption[];
}

export interface SwitchFieldConfig extends BaseFieldConfig {
  type: 'switch';
}

export interface NumberFieldConfig extends BaseFieldConfig {
  type: 'number';
  min: number;
  max: number;
}

export interface ImageFieldConfig extends BaseFieldConfig {
  type: 'image';
  placeholder?: string;
}

export interface NavItemsFieldConfig extends BaseFieldConfig {
  type: 'nav-items';
}

export interface SocialLinksFieldConfig extends BaseFieldConfig {
  type: 'social-links';
}

export interface ProductPickerFieldConfig extends BaseFieldConfig {
  type: 'product-picker';
}

export type FieldConfig =
  | TextFieldConfig
  | TextareaFieldConfig
  | ColorFieldConfig
  | SelectFieldConfig
  | SwitchFieldConfig
  | NumberFieldConfig
  | ImageFieldConfig
  | NavItemsFieldConfig
  | SocialLinksFieldConfig
  | ProductPickerFieldConfig;
