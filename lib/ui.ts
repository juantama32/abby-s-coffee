const base =
	"inline-flex items-center justify-center gap-2 rounded-full font-semibold transition min-h-[46px] px-[22px] text-[15px] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

export const btn = {
	primary: `${base} bg-leaf-d text-white hover:bg-moss`,
	wa: `${base} bg-wa text-[#07301a] hover:bg-[#1fbe5b]`,
	outlineDark: `${base} border-[1.5px] border-cream/40 text-cream hover:bg-cream/10`,
	outlineLight: `${base} border-[1.5px] border-ink/25 text-ink hover:bg-ink/5`,
	sm: "min-h-11 px-4 text-sm",
} as const;

export const eyebrow =
	"inline-block text-xs font-semibold tracking-[0.16em] uppercase mb-4";
