import './style.css';
import { Montserrat, Inter } from 'next/font/google';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import MobileBar from './components/MobileBar';
import IntroLogo from './components/IntroLogo';

const heading = Montserrat({ subsets: ['latin'], weight: ['600', '700', '800', '900'], variable: '--font-heading' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'Rellek Roofing | Excellence Above Everything',
  description: 'Rellek Roofing & Construction: roof replacement, repair, inspections and quality craftsmanship.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Decide before first paint whether the intro plays, so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem('rellek-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-playing')}catch(e){}`,
          }}
        />
      </head>
      <body>
        <IntroLogo />
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBar />
      </body>
    </html>
  );
}
