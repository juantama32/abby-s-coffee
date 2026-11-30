import { SectionHeading } from "@/components/SectionHeading";
import { PinIcon } from "@/components/icons";
import { btn } from "@/lib/ui";
import { GRAB_URL, SHOPEE_URL } from "@/lib/config";

export const ADDRESS_SHORT = "Apartemen Puncak Dharmahusada No. 30-32, Jl. Ir. Soekarno, Surabaya";
const QUERY = encodeURIComponent("Apartemen Puncak Dharmahusada, Jl. Dr. Ir. H. Soekarno No. 30-32, Mulyorejo, Surabaya");

export function LocationSection() {
  return (
    <section id="lokasi" className="bg-paper py-20">
      <div className="mx-auto max-w-wrap px-5">
        <SectionHeading label="Lokasi" title="Temukan kami" />
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-xl border border-ink/10 bg-white p-8">
            <h3 className="font-display text-2xl mb-3">Abby’s Coffee</h3>
            <p className="mb-6 flex gap-3 text-[17px]">
              <PinIcon className="mt-1 size-5 text-leaf-d" />
              <span>{ADDRESS_SHORT}</span>
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={`https://www.google.com/maps/dir/?api=1&destination=${QUERY}`} target="_blank" rel="noopener noreferrer" className={`${btn.primary} w-full sm:w-auto`}>Petunjuk arah</a>
              <a href={`https://www.google.com/maps/search/?api=1&query=${QUERY}`} target="_blank" rel="noopener noreferrer" className={`${btn.outlineLight} w-full sm:w-auto`}>Buka di Google Maps</a>
            </div>
            <p className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-muted">Atau pesan lewat aplikasi</p>
            <div className="flex gap-3">
              <a href={GRAB_URL} target="_blank" rel="noopener noreferrer" className={`${btn.sm} inline-flex flex-1 items-center justify-center rounded-full bg-[#00a74f] px-5 sm:flex-none font-semibold text-white`}>Grab</a>
              <a href={SHOPEE_URL} target="_blank" rel="noopener noreferrer" className={`${btn.sm} inline-flex flex-1 items-center justify-center rounded-full bg-[#ee4d2d] px-5 sm:flex-none font-semibold text-white`}>ShopeeFood</a>
            </div>
          </div>
          <div className="min-h-[300px] overflow-hidden rounded-xl border border-ink/10 bg-sand">
            <iframe
              src={`https://www.google.com/maps?q=${QUERY}&output=embed`}
              title="Peta lokasi Abby’s Coffee"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full min-h-[300px] w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
