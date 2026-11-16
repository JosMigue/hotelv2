import staticData from '@/app/static/home.json'
import { translate } from '@/app/helpers/translator';
import Link from 'next/link';
const Page = () => {
      const HOTELNAME = staticData.hotel_name;
    const NAV_LINKS = staticData.nav_links;
    return (
        <footer className="bg-[#0E0E0E] border-t border-[#C9A84C]/15 px-12 py-9
                         flex items-center justify-between">
            <span className="font-serif text-[#C9A84C] text-base tracking-[0.14em] uppercase">
                {HOTELNAME}
            </span>
            <nav className="flex gap-6">
                {NAV_LINKS.map(({ label, href }) => (
                    <a
                        key={href}
                        href={href}
                        className="text-[0.68rem] tracking-[0.15em] uppercase text-white/40
                         transition-colors duration-200 hover:text-[#C9A84C]"
                    >
                        {translate(label, 'es')}
                    </a>
                ))}
            </nav>
            <p className="text-[0.68rem] tracking-wide text-white/30">
                © {new Date().getFullYear()} {HOTELNAME}. All rights reserved.
            </p>
        </footer>
    )
}

export default Page;