import Image from "next/image";
import { btn } from "@/lib/ui";
import { waLink } from "@/lib/config";
import { WaIcon } from "@/components/icons";
import { eyebrow } from "@/lib/ui";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest text-cream pt-12 pb-20">
      <div className="lights" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => <i key={i} />)}
      </div>
      <div className="relative z-[1] mx-auto max-w-wrap px-5 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
        <div>
          <span className={cn(eyebrow, "text-leaf")}>Edisi Natal · To Go Series</span>
          <h1 className="text-[clamp(38px,6vw,64px)] mb-4">
            Manis secukupnya, <em className="italic text-leaf">bahagia seutuhnya</em>
          </h1>
          <p className="text-lg text-cream/90 max-w-[46ch] mb-6">
            Kopi susu, matcha, cokelat, dan teh siap bawa dalam botol atau cup. Racikan 100% arabica dari Abby’s Coffee, Surabaya.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={waLink("Halo Abby’s Coffee, saya mau pesan.")} target="_blank" rel="noopener noreferrer" className={btn.wa}>
              <WaIcon /> Pesan via WhatsApp
            </a>
            <a href="#menu" className={btn.outlineDark}>Lihat menu</a>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-6 text-sm text-cream/85">
            {["100% arabica", "Cup & Botol", "Antar hari ini"].map((f) => (
              <li key={f} className="before:content-[''] before:inline-block before:size-1.5 before:rounded-full before:bg-leaf before:mr-2 before:align-middle">
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-3 items-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-[0_0_40px_rgba(111,179,122,0.18)]">
            <Image src="/images/hero-1.jpg" alt="Cup Abby’s Coffee di booth event" fill priority sizes="(max-width:1024px) 45vw, 300px" className="object-cover" />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-[0_0_40px_rgba(111,179,122,0.18)] mt-8">
            <Image src="/images/hero-2.jpg" alt="Botol Kopsu Abby’s" fill sizes="(max-width:1024px) 45vw, 300px" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
