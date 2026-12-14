import type { Metadata } from 'next';
import {
  DM_Sans,
  Geist_Mono,
  Inter,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'QubeGrid — Storefront Theme Customizer',
  description:
    'Customize ecommerce storefront sections, colors, typography, and layout with instant live preview.',
};

const fontVariables = [
  inter.variable,
  plusJakarta.variable,
  dmSans.variable,
  playfair.variable,
  spaceGrotesk.variable,
  geistMono.variable,
].join(' ');

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body
        suppressHydrationWarning
        className="h-full overflow-hidden bg-studio-bg text-studio-text"
      >
        {children}
      </body>
    </html>
  );
}
