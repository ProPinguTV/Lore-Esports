import type { Metadata } from 'next';
import { Inter, Cinzel } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
});

export const metadata: Metadata = {
  title: 'Lore-Esports | League of Legends Team Hub',
  description: 'Hub competitivo ufficiale per Lore-Esports: MaxBonanza, ProPinguTV, Damad, Panda, Marco257, Tingly.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="bg-[#060B14] text-[#E0E6ED] font-sans antialiased min-h-screen selection:bg-[#C89B3C] selection:text-[#060B14]">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
