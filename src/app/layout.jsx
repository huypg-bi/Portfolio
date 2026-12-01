import { Be_Vietnam_Pro, JetBrains_Mono, VT323 } from 'next/font/google';
import { profile } from '@/data/profile';
import './globals.css';

const body = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
  display: 'swap',
});

const code = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-code',
  display: 'swap',
});

const pixel = VT323({
  subsets: ['latin', 'vietnamese'],
  weight: '400',
  variable: '--font-vt',
  display: 'swap',
});

export const metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: `Portfolio 3D voxel của ${profile.name}: ${profile.tagline}.`,
};

export const viewport = {
  themeColor: '#020617',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi" className={`${body.variable} ${code.variable} ${pixel.variable}`}>
      <body className="font-sans text-slate-200 antialiased">{children}</body>
    </html>
  );
}
