import { GrabIcon, ShopeeIcon } from "./icons";
import { GRAB_URL, SHOPEE_URL } from "@/lib/config";

const mini =
  "hidden size-[46px] place-items-center md:grid rounded-full border-2 border-white/90 text-white shadow-[0_8px_20px_rgba(0,0,0,0.3)] transition hover:scale-110";

/** Kolom kanan-bawah. Di HP hanya tombol keranjang; Grab/ShopeeFood pindah ke menu & section Lokasi agar tidak menutupi konten. */
export function FloatingActions({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2.5 pb-[env(safe-area-inset-bottom)]">
      <a href={GRAB_URL} target="_blank" rel="noopener noreferrer" aria-label="Pesan via Grab" title="Pesan via Grab" className={`${mini} bg-[#00a74f]`}>
        <GrabIcon className="size-6" />
      </a>
      <a href={SHOPEE_URL} target="_blank" rel="noopener noreferrer" aria-label="Pesan via ShopeeFood" title="Pesan via ShopeeFood" className={`${mini} bg-[#ee4d2d]`}>
        <ShopeeIcon className="size-6" />
      </a>
      {children}
    </div>
  );
}
