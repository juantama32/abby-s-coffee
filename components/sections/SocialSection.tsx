import { SectionHeading } from "@/components/SectionHeading";

export const SOCIALS = [
  { name: "Instagram", handle: "@abbys_in", desc: "Follow dan tag kami di Instagram", href: "https://www.instagram.com/abbys_in" },
  { name: "YouTube", handle: "@abbys_coffee", desc: "Edukasi, fakta, dan mitos soal kopi, teh, dan cokelat", href: "https://www.youtube.com/@abbys_coffee" },
  { name: "TikTok", handle: "@abbys.coffee", desc: "Ikuti video terbaru kami", href: "https://www.tiktok.com/@abbys.coffee" },
  { name: "Threads", handle: "@abbys_in", desc: "Ngobrol bareng kami di Threads", href: "https://www.threads.com/@abbys_in" },
] as const;

export function SocialSection() {
  return (
    <section id="ikuti" className="bg-forest text-cream py-20">
      <div className="mx-auto max-w-wrap px-5">
        <SectionHeading dark label="Sosial media" title="Ikuti kami" lead="Follow akun Abby’s dan jangan ketinggalan cerita kami." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="block rounded-xl border-[1.5px] border-cream/20 px-4 py-6 text-center transition hover:-translate-y-0.5 hover:border-leaf">
              <b className="block font-display text-lg">{s.name}</b>
              <span className="mt-1 block text-sm font-semibold text-leaf">{s.handle}</span>
              <small className="mt-2 block text-[13px] leading-tight text-cream/85">{s.desc}</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
