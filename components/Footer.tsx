import Image from "next/image";
import { SOCIALS } from "./sections/SocialSection";
import { ADDRESS_SHORT } from "./sections/LocationSection";

export function Footer() {
  return (
    <footer className="bg-forest text-cream/85 pt-16 pb-28">
      <div className="mx-auto flex max-w-wrap flex-wrap justify-between gap-8 px-5">
        <div className="max-w-sm">
          <Image src="/images/logo.png" alt="Abby’s Coffee" width={240} height={300} className="mb-4 h-16 w-auto" />
          <p className="mb-2 text-sm">{ADDRESS_SHORT}</p>
          <p className="text-sm">© {new Date().getFullYear()} Abby’s Coffee · Manis secukupnya, bahagia seutuhnya</p>
        </div>
        <div className="grid grid-cols-2 gap-x-8 text-sm sm:flex sm:flex-col">
          <p className="col-span-2 font-semibold text-cream">Ikuti kami</p>
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-cream">{s.name}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
