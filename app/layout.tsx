import type { Metadata, Viewport } from 'next';
import { Poppins, Permanent_Marker } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const permanentMarker = Permanent_Marker({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-marker',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Ev's Empanadas - Sabor Boricua · Just Like Abuela Made It",
  description:
    "Ev's Empanadas - Authentic Puerto Rican empanadillas. Beef and chicken, made with family sofrito. Catering and truck locations.",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#002147',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${permanentMarker.variable}`}>
      <body className="bg-slate-50 text-slate-900 font-[family-name:var(--font-poppins)]">
        {children}
      </body>
    </html>
  );
}
