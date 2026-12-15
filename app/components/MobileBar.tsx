import Link from 'next/link';
import { PHONE_HREF } from './site';

export default function MobileBar() {
  return (
    <div className="mobile-bar">
      <a href={PHONE_HREF}>Call Now</a>
      <Link href="/contact">Free Inspection</Link>
    </div>
  );
}
