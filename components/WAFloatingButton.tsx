import { WaIcon } from "./icons";
import { waLink } from "@/lib/config";

export function WAFloatingButton() {
  return (
    <a
      href={waLink("Halo Abby’s Coffee, saya mau tanya.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp"
      className="fixed bottom-4 left-4 z-30 hidden size-[52px] place-items-center rounded-full bg-wa text-[#07301a] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition hover:scale-105 md:grid"
    >
      <WaIcon className="size-7" />
    </a>
  );
}
