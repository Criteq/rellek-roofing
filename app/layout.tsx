import './style.css';
import { Montserrat, Inter } from 'next/font/google';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import MobileBar from './components/MobileBar';

const heading = Montserrat({ subsets: ['latin'], weight: ['600', '700', '800', '900'], variable: '--font-heading' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'Rellek Roofing | Excellence Above Everything',
  description: 'Rellek Roofing & Construction: roof replacement, repair, inspections and quality craftsmanship.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileBar />
      </body>
    </html>
  );
}
