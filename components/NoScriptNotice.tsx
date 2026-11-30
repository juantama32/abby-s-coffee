import { ADDRESS_SHORT } from "./sections/LocationSection";
import { getSellerPhoneDisplay, waLink } from "@/lib/config";

/** Keranjang & checkout butuh JavaScript. Tanpa JS, tetap tampilkan cara memesan lewat WhatsApp. */
export function NoScriptNotice() {
  return (
    <noscript>
      <div className="bg-[#fff5dc] px-5 py-4 text-center text-sm text-ink">
        <b>Aktifkan JavaScript untuk memesan lewat keranjang.</b> Atau pesan langsung via WhatsApp{" "}
        <a className="font-semibold underline underline-offset-4" href={waLink("Halo Abby’s Coffee, saya mau pesan.")}>
          {getSellerPhoneDisplay()}
        </a>
        . {ADDRESS_SHORT}.
      </div>
    </noscript>
  );
}
