import { ForkIcon } from "./icons";
import { GLASS_COLORS, parseRecipe } from "@/lib/glass";

const GLASS = "M8 10h28l-3 46H11z";

interface Layer { key: string; y: number; h: number }

function layers(recipe: string): Layer[] {
  const parts = parseRecipe(recipe);
  const total = parts.reduce((sum, p) => sum + p.w, 0) || 1;
  let y = 56;
  return parts.map((p) => {
    const h = (44 * p.w) / total;
    y -= h;
    return { key: p.code, y, h };
  });
}

/** Gelas berlapis: urutan resep = dari dasar ke atas. Tanpa resep => ikon makanan. */
export function GlassIcon({ id, recipe }: { id: string; recipe: string }) {
  if (!recipe) {
    return (
      <span className="grid place-items-center w-11 h-[54px] shrink-0 text-copper">
        <ForkIcon className="w-[30px] h-[30px]" />
      </span>
    );
  }
  const clip = `glass-${id}`;
  return (
    <svg viewBox="0 0 44 60" width="40" height="54" className="shrink-0" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d={GLASS} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {layers(recipe).map((l, i) => (
          <rect key={i} x="0" y={l.y.toFixed(1)} width="44" height={(l.h + 0.4).toFixed(1)} fill={GLASS_COLORS[l.key]?.hex ?? "#999"} />
        ))}
      </g>
      <path d={GLASS} fill="none" stroke="#c9bfa8" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
