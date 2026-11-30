import { SectionHeading } from "@/components/SectionHeading";
import { WaIcon } from "@/components/icons";
import { btn } from "@/lib/ui";
import { waLink } from "@/lib/config";

const tiers = [
  { min: "Lebih dari 30 pcs", pct: "10%" },
  { min: "Lebih dari 50 pcs", pct: "15%" },
  { min: "Lebih dari 100 pcs", pct: "20%" },
];

export function BulkSection() {
  return (
    <section id="bulk" className="bg-forest text-cream py-20">
      <div className="mx-auto max-w-wrap px-5">
        <SectionHeading dark label="Bulk order" title="Pesan lebih banyak, lebih hemat" lead="Diskon dihitung otomatis di keranjang berdasarkan jumlah pcs." />
        <div className="grid grid-cols-3 gap-2 md:gap-4 max-w-2xl mb-8">
          {tiers.map((t) => (
            <div key={t.pct} className="rounded-xl border-[1.5px] border-cream/20 p-3 md:p-6 text-center">
              <small className="block text-xs md:text-[15px] font-semibold">{t.min}</small>
              <b className="block font-display text-[34px] md:text-[52px] leading-none text-leaf my-2">{t.pct}</b>
              <span className="text-xs md:text-sm text-cream/85">diskon</span>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          {["Acara nikahan", "Corporate", "Stok di rumah"].map((x) => (
            <span key={x} className="rounded-full bg-cream px-4 py-2 text-sm font-semibold text-forest">{x}</span>
          ))}
        </div>
        <ul className="mb-8 max-w-[62ch] space-y-1 text-sm text-cream/90">
          <li>Pemesanan di atas 10 cup harap chat dulu.</li>
          <li>Lebih dari 10 botol bisa diantar langsung (offline) dengan harga khusus via chat WhatsApp.</li>
        </ul>
        <div className="flex flex-wrap gap-3">
          <a href="#menu" className={btn.primary}>Pilih menu</a>
          <a href={waLink("Halo Abby’s Coffee, saya mau tanya bulk order.")} target="_blank" rel="noopener noreferrer" className={btn.wa}>
            <WaIcon /> Tanya bulk order
          </a>
        </div>
      </div>
    </section>
  );
}
