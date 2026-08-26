import type { Metadata, Viewport } from 'next';
import { Archivo, Geist_Mono } from 'next/font/google';
import './globals.css';

const archivo = Archivo({
  variable: '--font-sans',
  subsets: ['latin'],
  axes: ['wdth'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pixelcypherstudio.in'),
  title: {
    default: 'MGC Studio | Unlocking Digital Success',
    template: '%s | MGC Studio',
  },
  description:
    'Full-stack digital studio creating captivating web experiences, driving e-commerce growth, and maximizing digital impact.',
  keywords: [
    'MGC Studio',
    'MGC Studios',
    'PixelCypher Studio',
    'video editing',
    'reels edits',
    'web design',
    'ecommerce',
    'digital agency',
    'social media marketing',
    'conversion rate optimization',
    'paid traffic',
    'email marketing',
    'design studio',
    'branding agency',
    'motion graphics',
    'web development',
    'UI UX design',
    'creative studio India',
    'design studio in Kalyan',
    'design studio in Mumbai',
    'branding agency Kalyan',
    'web development Kalyan',
  ],
  creator: 'MGC Studio',
  publisher: 'MGC Studio',
  icons: {
    icon: '/MGCSTUDIO.svg',
  },
  openGraph: {
    title: 'MGC Studio | Unlocking Digital Success',
    description:
      'Full-stack digital studio creating captivating web experiences, driving e-commerce growth, and maximizing digital impact.',
    type: 'website',
    locale: 'en_US',
    siteName: 'MGC Studio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MGC Studio | Unlocking Digital Success',
    description:
      'Full-stack digital studio creating captivating web experiences, driving e-commerce growth, and maximizing digital impact.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f1f0ec',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${geistMono.variable} h-full`}
    >
      <body className="bg-paper text-ink flex min-h-full flex-col">
        {/* Direction contract
            THESIS: A monochrome editorial studio site — massive expanded
            grotesque headlines, paper-and-ink palette, mono meta labels —
            refusing the gradient-hero/rounded-card agency template.
            OWN-WORLD: #f1f0ec paper, #141412 ink, zero chroma imagery
            (global grayscale), hairline rules, Archivo stretched to 125%
            for display, Geist Mono for parenthetical labels.
            STORY: MGC Studio is a full-stack digital studio (video, web,
            e-commerce, growth) in Kalyan, India; visitors scan services,
            process, one real testimonial, FAQ, then email to start.
            FIRST VIEWPORT: fixed blend-mode nav; full-bleed grayscale key
            visual; stacked display headline "UNLOCKING DIGITAL SUCCESS FOR
            AMBITIOUS BRANDS" overlapping it; email CTA; grounded stats row.
            FORM: brief-pinned world (bymonolog.com reference); no seed roll.
            FINISH: unreviewed and undocumented is unfinished; this build
            ends with the finish review, the verdict, and DESIGN.md. */}
        {children}
      </body>
    </html>
  );
}
