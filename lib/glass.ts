/** Palet & format resep gelas. Resep = "kode+bobot" dipisah koma, urut dari dasar ke atas, mis. "Ar2,M3,E2". */
export const GLASS_COLORS: Record<string, { label: string; hex: string }> = {
  E: { label: "Espresso", hex: "#3f2515" },
  M: { label: "Susu", hex: "#f2e7d4" },
  Om: { label: "Oatmilk", hex: "#e6d6b6" },
  W: { label: "Air", hex: "#c9dce2" },
  Ar: { label: "Gula aren", hex: "#8a5522" },
  Bs: { label: "Butterscotch", hex: "#d89a3b" },
  Rh: { label: "Rhum", hex: "#7b3f2a" },
  Ha: { label: "Hazelnut", hex: "#b9824a" },
  Ca: { label: "Karamel", hex: "#c47a2a" },
  Cs: { label: "Saus karamel", hex: "#d98a2b" },
  Sc: { label: "Salted caramel", hex: "#cf9440" },
  Pe: { label: "Peach", hex: "#f4a76b" },
  Ly: { label: "Lychee", hex: "#f2c7cf" },
  Ap: { label: "Green apple", hex: "#a9d46b" },
  Mt: { label: "Matcha", hex: "#86ab52" },
  St: { label: "Berries", hex: "#d9344f" },
  Bl: { label: "Biru (blue)", hex: "#4aa8e0" },
  Dc: { label: "Dark choco", hex: "#4a2a1c" },
  Mn: { label: "Mint", hex: "#7fd1b0" },
  Va: { label: "Vanila", hex: "#f5e6b8" },
  Co: { label: "Cookies", hex: "#2a2220" },
  Te: { label: "Teh", hex: "#b5651d" },
  Sk: { label: "Susu kental", hex: "#eadbb0" },
  F: { label: "Foam", hex: "#fbf4e6" },
  Oj: { label: "Jus jeruk", hex: "#f2a33a" },
  Of: { label: "Foam jeruk", hex: "#f8dcae" },
  Mg: { label: "Mango", hex: "#f6b81c" },
  Cp: { label: "Cappuccino", hex: "#6b4531" },
};

export interface GlassLayer { code: string; w: number }

export const MAX_GLASS_LAYERS = 8;

export function parseRecipe(recipe: string): GlassLayer[] {
  return recipe
    .split(",")
    .map((x) => /^([A-Za-z]+)(\d+(?:\.\d+)?)$/.exec(x.trim()))
    .filter((m): m is RegExpExecArray => m !== null)
    .map((m) => ({ code: m[1], w: Number(m[2]) }));
}

export function serializeRecipe(layers: GlassLayer[]): string {
  return layers.map((l) => `${l.code}${l.w}`).join(",");
}

/** "" (bukan minuman) dianggap valid. */
export function isValidRecipe(recipe: string): boolean {
  if (recipe === "") return true;
  const parts = recipe.split(",");
  if (parts.length > MAX_GLASS_LAYERS) return false;
  return parts.every((p) => {
    const m = /^([A-Za-z]+)(\d+(?:\.\d+)?)$/.exec(p);
    return m !== null && m[1] in GLASS_COLORS && Number(m[2]) > 0 && Number(m[2]) <= 9;
  });
}
