import Link from "next/link";
import roomsData from '@/app/static/rooms.json'
import { Room } from "@/app/helpers/types";
import RoomCard from "@/app/components/ui/RoomCard";
import { translate } from "@/app/helpers/translator";

const ROOMS: Room[] = roomsData as Room[];

export default function RoomsPage() {
    return (
        <>
            <section className="relative h-[52vh] flex items-end pb-16 px-12 overflow-hidden">
                <div
                    className="absolute inset-0"
                    style={{
                        background: `
              linear-gradient(to bottom, rgba(14,14,14,0.4) 0%, rgba(14,14,14,0.75) 60%, #0E0E0E 100%),
              url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1400&q=80') center/cover no-repeat
            `,
                    }}
                />
                <div className="relative">
                    <p className="section-label">{translate('Accommodations', 'es')}</p>
                    <div className="gold-rule" />
                    <h1 className="font-serif text-[clamp(2.8rem,6vw,5rem)] font-light
                         leading-[1.05] text-[#F5F2EC]">
                        {translate('Our Rooms', 'es')}<br />
                        <em className="text-[#C9A84C] italic">&amp; Suites</em>
                    </h1>
                </div>
            </section>
            <section className="bg-[#181818] px-12 py-14 flex flex-col sm:flex-row items-center justify-between gap-12">
                <p className="text-[0.85rem] leading-[1.95] text-white/60 max-w-xl">
                    
                </p>
                <div className="flex gap-2 shrink-0">
                    <span className="text-[0.68rem] tracking-[0.18em] uppercase text-white/40 self-center mr-2">
                        {ROOMS.length} {translate('Rooms available', 'es')}
                    </span>
                    <div className="w-px h-6 bg-[#C9A84C]/30 self-center mx-3" />
                    <span className="text-[0.68rem] tracking-[0.18em] uppercase text-[#C9A84C]">
                        {translate('All inclusive of taxes', 'es')}
                    </span>
                </div>
            </section>
            <main className="bg-[#0E0E0E] px-4 sm:px-12 py-4 sm:py-20">
                <div className="flex flex-col gap-4 sm:gap-0.5">
                    {ROOMS.map((room, idx) => (
                        <RoomCard key={room.id} room={room} reverse={idx % 2 !== 0} />
                    ))}
                </div>
            </main>
        </>
    );
}