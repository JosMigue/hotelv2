import {Room, QUICK_PROPS, PROPERTY_ICONS, PROPERTY_LABELS, RoomProperties} from "@/app/helpers/types";
import Link from "next/link";

function RoomCard({ room, reverse }: { room: Room; reverse: boolean }) {
    const { properties: p } = room;
    function PolicyLine({ label, text }: { label: string; text: string }) {
        return (
            <div className="flex gap-3 text-[0.75rem] leading-[1.7]">
                <span className="text-[#C9A84C] shrink-0 tracking-wide">{label}:</span>
                <span className="text-white/50">{text}</span>
            </div>
        );
    }
    return (
        <article
            className={`grid grid-cols-1 sm:grid-cols-2 min-h-[520px] bg-[#181818]
            ${reverse ? "direction-reverse" : ""}`}
            style={{ direction: reverse ? "rtl" : "ltr" }}>
            <div className="relative overflow-hidden group" style={{ direction: "ltr" }}>
                <img
                    src={room.featured_image}
                    alt={room.alt}
                    className="w-full h-full object-cover transition-transform duration-700
                     group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 flex gap-0.5 h-16">
                    {room.gallery.slice(1).map((src: string, i: number) => (
                        <img
                            key={i}
                            src={src}
                            alt={`${room.alt} gallery ${i + 2}`}
                            className="flex-1 object-cover opacity-70 hover:opacity-100
                         transition-opacity duration-200 cursor-pointer"
                        />
                    ))}
                </div>
            </div>
            <div
                className="flex flex-col justify-between p-12"
                style={{ direction: "ltr" }}
            >
                <div>
                    <p className="section-label">{room.seo_tags.split(",")[0].trim()}</p>
                    <div className="gold-rule" />
                    <h2 className="font-serif text-[1.5rem] sm:text-[2.2rem] font-light text-[#F5F2EC] mb-3">
                        {room.name}
                    </h2>
                    <p className="font-serif text-[1rem] sm:text-[1.6rem] font-light text-[#C9A84C] mb-8">
                        {room.price}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5 mb-8">
                        {QUICK_PROPS.map((key: string) => {
                            const raw = p[key as keyof RoomProperties];
                            const value =
                                key === "max_occupancy"
                                    ? `${raw} guests`
                                    : key === "min_stay"
                                        ? `${raw} nights`
                                        : String(raw);

                            return (
                                <div key={key} className="flex flex-col gap-1">
                                    <span className="text-[0.6rem] tracking-[0.22em] uppercase text-white/40">
                                        {PROPERTY_ICONS[key]} {PROPERTY_LABELS[key]}
                                    </span>
                                    <span className="text-[0.82rem] text-[#F5F2EC]">{value}</span>
                                </div>
                            );
                        })}
                    </div>
                    <ul className="flex flex-col gap-2 mb-8">
                        {p.amenities.map((item) => (
                            <li
                                key={item}
                                className="flex items-start gap-3 text-[0.8rem] text-white/60"
                            >
                                <span className="text-[#C9A84C] mt-0.5 shrink-0">—</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className="border-t border-[#C9A84C]/15 pt-6 flex flex-col gap-3">
                        <PolicyLine label="Cancellation" text={p.cancellation_policy} />
                        <PolicyLine label="Refund" text={p.refund_policy} />
                    </div>
                </div>
                <div className="flex flex-row gap-3 mt-8">
                    <Link
                        href={`/rooms/${room.id}`}
                        className="px-8 py-3 bg-[#C9A84C] text-[#0E0E0E] text-[0.72rem]
                       tracking-[0.2em] uppercase font-medium
                       transition-colors duration-200 hover:bg-[#E4C97E]"
                    >
                        Book Now
                    </Link>
                    <Link
                        href={`/rooms/${room.id}`}
                        className="px-8 py-3 border border-[#C9A84C]/40 text-white/60
                       text-[0.72rem] tracking-[0.2em] uppercase
                       transition-colors duration-200
                       hover:border-[#C9A84C] hover:text-[#C9A84C]"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </article>
    );
}

export default RoomCard;