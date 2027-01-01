import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../styles/globals.css';

const title = 'Shaskia Putri Devi | Full-Stack Developer';

export const metadata: Metadata = {
  metadataBase: new URL('https://portofolio-shaskia.vercel.app'),
  title,
  description:
    'Portfolio of Shaskia Putri Devi, an Informatics Engineering graduate and Full-Stack Developer (React, TypeScript, REST and gRPC APIs) based in Bandung, Indonesia.',
  alternates: { canonical: '/' },
  icons: { icon: '/images/heart.png' },
  openGraph: {
    type: 'website',
    url: '/',
    title,
    description:
      'Informatics Engineering graduate building web apps with React, TypeScript, REST and gRPC. Open to opportunities.',
    images: ['/og.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        {/* light mode disembunyikan; aktifkan lagi bareng SHOW_THEME_TOGGLE di App.tsx
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}",
          }}
        />
        */}
        <div id="root">{children}</div>
      </body>
    </html>
  );
}