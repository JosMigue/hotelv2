import staticData from '@/app/static/home.json'
import { translate } from '@/app/helpers/translator';
import Link from 'next/link';
const Page = () => {
    const HOTELNAME = staticData.hotel_name;
    const NAV_LINKS = staticData.nav_links;
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-6
                      bg-gradient-to-b from-[rgba(14,14,14,0.95)] to-transparent">
            <span className="font-serif text-[#C9A84C] text-xl tracking-widest uppercase">
                {HOTELNAME}
            </span>

            <ul className="flex gap-9 list-none">
                {NAV_LINKS.map(({ label, href }) => (
                    <li key={href}>
                        <a
                            href={href}
                            className="text-[0.72rem] tracking-[0.18em] uppercase text-white/70
                           relative transition-colors duration-200 hover:text-[#C9A84C]
                           after:absolute after:bottom-[-3px] after:left-0 after:right-0
                           after:h-px after:bg-[#C9A84C] after:scale-x-0 after:origin-left
                           after:transition-transform after:duration-300
                           hover:after:scale-x-100"
                        >
                            {translate(label, 'es')}
                        </a>
                    </li>
                ))}
            </ul>

            <Link
                href="/rooms"
                className="text-[0.7rem] tracking-[0.2em] uppercase px-6 py-2.5
                     border border-[#C9A84C] text-[#C9A84C]
                     transition-colors duration-200 hover:bg-[#C9A84C] hover:text-[#0E0E0E]"
            >
                {translate("Book Now", "es")}
            </Link>
        </nav>
    )
}

export default Page;