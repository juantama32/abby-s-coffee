"use client";

import { GlassIcon } from "@/components/GlassIcon";
import { GLASS_COLORS, MAX_GLASS_LAYERS, parseRecipe, serializeRecipe, type GlassLayer } from "@/lib/glass";
import { btn } from "@/lib/ui";
import { cn } from "@/lib/utils";

const iconBtn = "grid size-11 shrink-0 place-items-center rounded-lg border border-ink/20 bg-white text-lg disabled:opacity-40";

/** Daftar lapisan ditampilkan dari ATAS ke dasar, sama seperti gelas; resep disimpan dari dasar ke atas. */
export function GlassBuilder({ value, onChange }: { value: string; onChange: (recipe: string) => void }) {
  const layers = parseRecipe(value);
  const set = (next: GlassLayer[]) => onChange(serializeRecipe(next));
  const update = (i: number, patch: Partial<GlassLayer>) => set(layers.map((l, k) => (k === i ? { ...l, ...patch } : l)));
  const swap = (i: number, j: number) => {
    const next = [...layers];
    [next[i], next[j]] = [next[j], next[i]];
    set(next);
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row">
      <div className="shrink-0 self-center [&_svg]:h-[108px] [&_svg]:w-[80px]">
        <GlassIcon id="builder" recipe={value} />
      </div>
      <div className="min-w-0 flex-1 space-y-2">
        {[...layers].reverse().map((l, vi) => {
          const i = layers.length - 1 - vi;
          return (
            <div key={i} className="space-y-2 rounded-lg border border-ink/10 bg-white/60 p-2">
              <div className="flex items-center gap-2">
              <span aria-hidden="true" className="size-5 shrink-0 rounded-full border border-ink/20" style={{ background: GLASS_COLORS[l.code]?.hex }} />
              <select
                aria-label={`Warna lapisan ${vi + 1}`}
                value={l.code}
                onChange={(e) => update(i, { code: e.target.value })}
                className="min-h-11 min-w-0 flex-1 rounded-lg border border-ink/20 bg-white px-2 text-base"
              >
                {Object.entries(GLASS_COLORS).map(([code, c]) => (
                  <option key={code} value={code}>{c.label}</option>
                ))}
              </select>
              </div>
              <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button type="button" aria-label="Kurangi ketebalan" disabled={l.w <= 0.5} onClick={() => update(i, { w: Math.max(0.5, l.w - 0.5) })} className={iconBtn}>−</button>
                <span className="w-8 text-center text-sm font-semibold" aria-label={`Ketebalan ${l.w}`}>{l.w}</span>
                <button type="button" aria-label="Tambah ketebalan" disabled={l.w >= 9} onClick={() => update(i, { w: Math.min(9, l.w + 0.5) })} className={iconBtn}>+</button>
              </div>
              <div className="flex gap-1">
                <button type="button" aria-label="Naikkan lapisan" disabled={i === layers.length - 1} onClick={() => swap(i, i + 1)} className={iconBtn}>↑</button>
                <button type="button" aria-label="Turunkan lapisan" disabled={i === 0} onClick={() => swap(i, i - 1)} className={iconBtn}>↓</button>
                <button type="button" aria-label="Hapus lapisan" onClick={() => set(layers.filter((_, k) => k !== i))} className={cn(iconBtn, "text-red-700")}>✕</button>
              </div>
              </div>
            </div>
          );
        })}
        <button
          type="button"
          disabled={layers.length >= MAX_GLASS_LAYERS}
          onClick={() => set([...layers, { code: layers.length === 0 ? "E" : "M", w: 2 }])}
          className={cn(btn.outlineLight, btn.sm)}
        >
          + Tambah lapisan
        </button>
        <p className="text-xs text-muted">Atas = lapisan paling atas gelas. Ketebalan relatif (1–9). Maks {MAX_GLASS_LAYERS} lapisan.</p>
      </div>
    </div>
  );
}
