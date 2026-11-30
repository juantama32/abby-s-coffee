"use client";

import { BOTTLE, CUP, hasPackaging, normalizeOptions } from "@/lib/pricing";
import { formatK } from "@/lib/utils";
import type { Foam, Ice, LineOptions, Milk, Product, Shot, Size, Sugar } from "@/lib/types";
import { Chips } from "./Chips";

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-5 first:mt-0">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">{title}</p>
      {children}
    </div>
  );
}

/** Semua pilihan kustomisasi satu item. Dipakai di lembar Edit. */
export function OptionFields({
  product: p,
  value,
  onChange,
}: {
  product: Product;
  value: LineOptions;
  onChange: (next: LineOptions) => void;
}) {
  const set = <K extends keyof LineOptions>(k: K, v: LineOptions[K]) => onChange(normalizeOptions(p, { ...value, [k]: v }));
  const bottle = value.sz === BOTTLE;
  const diff = p.cupPrice !== p.bottlePrice;

  const sizeOpts: ReadonlyArray<readonly [Size, string]> = p.noBottle
    ? [[CUP, "Cup 400ml (botol tidak tersedia)"]]
    : [
        [CUP, "Cup 400ml" + (diff ? ` · ${formatK(p.cupPrice)}` : "")],
        [BOTTLE, "Botol 200ml" + (diff ? ` · ${formatK(p.bottlePrice)}` : "")],
      ];
  const foamSuffix = p.foam === 2 ? " (ganti, gratis)" : " (+3K)";

  return (
    <div>
      {hasPackaging(p) && (
        <Row title="Packaging"><Chips label="Packaging" options={sizeOpts} value={value.sz} onChange={(v) => set("sz", v)} /></Row>
      )}
      {p.sugar > 0 && (
        <Row title={p.sugar === 2 ? "Sweet level" : "Sugar level"}>
          <Chips<Sugar>
            label="Tingkat manis"
            value={value.sugar}
            onChange={(v) => set("sugar", v)}
            options={p.sugar === 2 ? [["", "Normal sweet"], ["Less sweet", "Less sweet"]] : [["", "Gula normal"], ["Less sugar", "Less sugar"], ["No sugar", "No sugar"]]}
          />
        </Row>
      )}
      {p.milk && (
        <Row title="Pilihan susu">
          <Chips<Milk> label="Pilihan susu" value={value.milk} onChange={(v) => set("milk", v)} options={[["", "Susu biasa"], ["Oatmilk", "Oatmilk (gratis)"], ["Almond Milk", "Almond +5K"]]} />
        </Row>
      )}
      {isIceApplicable(p, bottle) && (
        <Row title="Ice level">
          <Chips<Ice> label="Ice level" value={value.ice} onChange={(v) => set("ice", v)} options={[["", "Es normal"], ["Less ice", "Less ice"], ["No ice", "No ice"]]} />
        </Row>
      )}
      {p.espresso && (
        <Row title="Tambah espresso">
          <Chips<Shot> label="Espresso shot" value={value.shot} onChange={(v) => set("shot", v)} options={[[0, "Tanpa shot"], [1, "+1 shot (+5K)"], [2, "+2 shot (+10K)"], [3, "+3 shot (+15K)"]]} />
        </Row>
      )}
      {p.foam > 0 && !bottle && (
        <Row title="Foam">
          <Chips<Foam>
            label="Foam"
            value={value.foam}
            onChange={(v) => set("foam", v)}
            options={[["", p.foam === 2 ? "Foam bawaan" : "Tanpa foam"], ["Foam Caramel", "Foam Caramel" + foamSuffix], ["Foam Vanilla", "Foam Vanilla" + foamSuffix], ["Foam Seasalt", "Foam Seasalt" + foamSuffix]]}
          />
        </Row>
      )}
    </div>
  );
}

function isIceApplicable(p: Product, bottle: boolean): boolean {
  return p.glass !== "" && !bottle;
}
