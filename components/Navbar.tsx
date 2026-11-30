import Image from "next/image";
import { WaIcon } from "./icons";
import { btn } from "@/lib/ui";
import { waLink } from "@/lib/config";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

const links = [
  ["#menu", "Menu"],
  ["#bulk", "Bulk order"],
  ["#testimoni", "Testimoni"],
  ["#galeri", "Galeri"],
  ["#lokasi", "Lokasi"],
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 bg-forest text-cream border-b border-cream/15">
      <div className="mx-auto max-w-wrap px-5 h-16 flex items-center gap-6">
        <a href="#top" aria-label="Abby’s Coffee" className="shrink-0">
          <Image src="/images/logo.png" alt="Abby’s Coffee" width={240} height={300} className="h-11 w-auto" priority />
        </a>
        <nav className="ml-auto hidden lg:flex gap-6 text-sm font-medium" aria-label="Navigasi utama">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="opacity-80 hover:opacity-100 transition">{label}</a>
          ))}
        </nav>
        <a
          href={waLink("Halo Abby’s Coffee, saya mau pesan.")}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(btn.wa, btn.sm, "ml-auto lg:ml-0")}
        >
          <WaIcon />
          <span className="hidden sm:inline">Pesan via WhatsApp</span>
          <span className="sm:hidden">Pesan</span>
        </a>
        <MobileMenu links={links} />
      </div>
    </header>
  );
}
