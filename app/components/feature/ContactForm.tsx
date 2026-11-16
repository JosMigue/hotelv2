import { translate } from "@/app/helpers/translator";
const Page = () => {
    return (
        <form className="flex flex-col gap-4">
            {[
                { type: "text", placeholder: translate("Your name", "es") },
                { type: "email", placeholder: translate("Email address", "es") },
                { type: "text", placeholder: translate("Subject", "es") },
            ].map(({ type, placeholder }) => (
                <input
                    key={placeholder}
                    type={type}
                    placeholder={placeholder}
                    className="bg-[#181818] border border-[#C9A84C]/20 text-[#F5F2EC]
                         text-[0.82rem] px-4 py-3.5 outline-none
                         placeholder:text-white/30 placeholder:tracking-wide
                         focus:border-[#C9A84C] transition-colors duration-200"
                />
            ))}
            <textarea
                rows={5}
                placeholder={translate("Your message…", "es")}
                className="bg-[#181818] border border-[#C9A84C]/20 text-[#F5F2EC]
                       text-[0.82rem] px-4 py-3.5 outline-none resize-none
                       placeholder:text-white/30 placeholder:tracking-wide
                       focus:border-[#C9A84C] transition-colors duration-200"
            />
            <button
                type="submit"
                className="self-start px-9 py-3.5 bg-[#C9A84C] text-[#0E0E0E]
                       text-[0.72rem] tracking-[0.2em] uppercase font-medium
                       transition-colors duration-200 hover:bg-[#E4C97E]"
            >
                {translate("Send Message", "es")}
            </button>
        </form>
    )
}
export default Page;