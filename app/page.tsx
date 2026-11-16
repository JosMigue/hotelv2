import Image from "next/image";
import Link from "next/link";
import { translate } from "./helpers/translator";
import staticData from './static/home.json'
import ContactForm from "./components/feature/ContactForm";
import { info } from "console";
const HOTELNAME = staticData.hotel_name;
const SLOGAN = staticData.slogan;
const INFO = staticData.main_info;
const STATS = staticData.stats
const AMENITIES = staticData.amenities;
const FEATURED_ROOMS = staticData.featured_rooms
const GALLERY_IMAGES = staticData.short_gallery;

export default function Page() {
  return (
    <>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 hero-zoom"
          style={{
            background: `
              linear-gradient(to bottom, rgba(14,14,14,0.3) 0%, rgba(14,14,14,0.65) 60%, #0E0E0E 100%),
              url('${staticData.hero.img}') center/cover no-repeat
            `,
          }}
        />

        <div className="relative text-center hero-fade">
          <p className="section-label">Est. 2020 · Michoacán, Mexico</p>
          <h1 className="font-serif text-[clamp(3.5rem,8vw,7rem)] font-light leading-[1.05] text-[#F5F2EC] mb-7">
            Hotel<br />
            <em className="text-[#C9A84C] italic">Hacienda</em>
            <br />Trinidad
          </h1>
          <p className="text-[0.82rem] tracking-[0.12em] text-white/70 max-w-[380px] mx-auto mb-11 leading-[1.9]">
            {SLOGAN}
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/rooms"
              className="px-9 py-3.5 bg-[#C9A84C] text-[#0E0E0E] text-[0.72rem]
                         tracking-[0.2em] uppercase font-medium
                         transition-colors duration-200 hover:bg-[#E4C97E]"
            >
              {translate("Book Now", "es")}
            </Link>
            <a
              href="#about"
              className="px-9 py-3.5 border border-white/35 text-white/70
                         text-[0.72rem] tracking-[0.2em] uppercase
                         transition-colors duration-200 hover:border-[#C9A84C] hover:text-[#C9A84C]"
            >
              {translate("Explore", "es")}
            </a>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 scroll-bounce
                        flex flex-col items-center gap-2
                        text-[0.62rem] tracking-[0.25em] uppercase text-white/50">
          <span>Scroll</span>
          <div className="w-px h-12 bg-[#C9A84C]" />
        </div>
      </section>

      <section
        id="about"
        className="grid md:grid-cols-2 grid-cols-1 gap-20 items-center md:px-12 px-2 py-24 bg-[#181818]"
      >
        <div>
          <p className="section-label">{translate("Our Story", "es")}</p>
          <div className="gold-rule" />
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.15] text-[#F5F2EC] mb-6">
            {translate("A century of refined", "es")}<br />{translate("hospitality", "es")}
          </h2>
          <p className="text-[0.90rem] leading-[1.95] text-white/70 max-w-[560px]">
            {translate("Nestled in the heart of Michoacán", "es")}, {HOTELNAME} {translate('hotel_description', 'es')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1 gap-x-8">
          {STATS.map(({ value, label }) => (
            <div
              key={label}
              className="py-6 border-t border-[#C9A84C]/20 flex flex-col gap-1"
            >
              <span className="font-serif text-[2.8rem] font-light text-[#C9A84C]">
                {value}
              </span>
              <span className="text-[0.68rem] tracking-[0.2em] uppercase text-white/60">
                {translate(label, "es")}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="amenities" className="md:px-12 px-2 py-24 bg-[#0E0E0E]">
        <p className="section-label">{translate("What we offer", "es")}</p>
        <div className="gold-rule" />
        <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.15] text-[#F5F2EC] mb-14">
          Every comfort,<br />thoughtfully arranged
        </h2>

        <div className="grid md:grid-cols-4 grid-cols-1 gap-0.5">
          {AMENITIES.map(({ icon, name, desc }) => (
            <div
              key={name}
              className="bg-[#232323] px-7 py-10 border-b-2 border-transparent
                         transition-all duration-200
                         hover:border-[#C9A84C] hover:bg-[#181818]"
            >
              <div className="text-[1.8rem] mb-5 md:align-center">{icon}</div>
              <h3 className="font-serif text-[1.1rem] text-[#F5F2EC] mb-2.5">{name}</h3>
              <p className="text-[0.78rem] leading-[1.8] text-white/60">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="rooms" className="md:px-12 px-2 py-24 bg-[#181818]">
        <p className="section-label">{translate("Featured Rooms", "es")}</p>
        <div className="gold-rule" />
        <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.15] text-[#F5F2EC] mb-14">
          {translate("Spaces designed", "es")}<br />{translate("for stillness", "es")}
        </h2>

        <div className="grid md:grid-cols-2 grid-cols-1 md:gap-0.5 gap-6">
          {FEATURED_ROOMS.map(({ tag, name, price, image, alt }) => (
            <div key={name} className="relative overflow-hidden group cursor-pointer">
              <img
                src={image}
                alt={alt}
                className="w-full h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-9"
                style={{
                  background: "linear-gradient(to top, rgba(14,14,14,0.92) 0%, transparent 50%)",
                }}
              >
                <span className="text-[0.62rem] tracking-[0.28em] uppercase text-[#C9A84C] mb-2">
                  {tag}
                </span>
                <h3 className="font-serif text-[1.8rem] font-light text-[#F5F2EC] mb-2">
                  {name}
                </h3>
                <p className="text-[0.78rem] text-white/60 tracking-wide">
                  from{" "}
                  <span className="text-[#C9A84C] font-serif text-[1.1rem]">{price}</span>
                  {" "}/ night
                </p>
                <Link
                  href="/rooms"
                  className="mt-4 self-start px-6 py-2.5 border border-[#C9A84C]
                             text-[#C9A84C] text-[0.68rem] tracking-[0.2em] uppercase
                             transition-colors duration-200 hover:bg-[#C9A84C] hover:text-[#0E0E0E]"
                >
                  View &amp; Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="gallery" className="md:px-12 px-2 py-24 bg-[#0E0E0E]">
        <p className="section-label">{translate("Gallery", "es")}</p>
        <div className="gold-rule" />
        <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.15] text-[#F5F2EC] mb-14">
          {translate("Moments captured", "es")}<br />{translate("in light", "es")}
        </h2>

        <div
          className="grid gap-0.5 "
          style={{ gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "260px 260px" }}
        >
          {GALLERY_IMAGES.map(({ src, alt, large }, i) => (
            <div
              key={alt}
              className={`overflow-hidden relative group ${large ? "row-span-2" : ""}`}
            >
              <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 transition-colors duration-300
                           group-hover:bg-[rgba(201,168,76,0.08)]"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-8">
          <Link
            href="/gallery"
            className="px-9 py-3.5 border border-white/35 text-white/70
                       text-[0.72rem] tracking-[0.2em] uppercase
                       transition-colors duration-200 hover:border-[#C9A84C] hover:text-[#C9A84C]"
          >
            {translate("View Full Gallery", "es")} →
          </Link>
        </div>
      </section>

      <section
        id="contact"
        className="grid md:grid-cols-2 grid-cols-1 gap-20 items-start px-12 py-24 bg-[#232323]"
      >
        <div>
          <p className="section-label">{translate("Get in touch", "es")}</p>
          <div className="gold-rule" />
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] font-light leading-[1.15] text-[#F5F2EC] mb-10">
            {translate("We'd love to hear from you", "es")}
          </h2>

          <div className="flex flex-col gap-7">
            {[
              { icon: "📍", label: translate("Location", "es"), value: INFO.location },
              { icon: "✉", label: translate("Email", "es"), value: INFO.email },
              { icon: "📞", label: translate("Phone", "es"), value: INFO.phone },
            ].map(({ icon, label, value }) => (
              <div key={label} className="flex gap-4 items-start">
                <div className="w-10 h-10 border border-[#C9A84C]/20 flex items-center
                                justify-center text-[#C9A84C] shrink-0 mt-0.5">
                  {icon}
                </div>
                <div>
                  <div className="text-[0.62rem] tracking-[0.22em] uppercase text-[#C9A84C] mb-1">
                    {label}
                  </div>
                  <div className="text-[0.85rem] text-white/70 leading-[1.7] whitespace-pre-line">
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <ContactForm />

      </section>
    </>
  );
}
