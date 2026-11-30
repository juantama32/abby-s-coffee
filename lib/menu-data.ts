import type { Product } from "./types";

type Row = [
	name: string,
	price: number,
	desc: string,
	glass: string,
	milk: 0 | 1,
];
type Cat = [label: string, rows: Row[]];

/** Harga cup yang berbeda dari harga botol (dalam ribuan). */
const CUP_PRICE: Record<string, number> = {
	"Oat Latte": 22,
	Latte: 22,
	"Kopsu Abbys": 22,
	"Butterscotch Seasalt": 25,
	"Rhum Latte": 25,
	"Hazelnut Latte": 25,
	"Caramel Machiato": 25,
	"Salted Caramel Latte": 25,
	Americano: 20,
	Peachcano: 20,
	Lycheecano: 20,
	Applericano: 20,
	"Matcha Latte": 25,
	"Matcha Seasalt": 25,
	"Matcha Berry": 25,
	"Dirty Matcha": 25,
	"Blue Matcha": 25,
	"Dark Choco": 25,
	"Choco Rhum": 25,
	"Choco Mint": 25,
	"Hazelnut Choco": 25,
	"Cookies N Cream": 25,
};

const NO_BOTTLE = ["Cappuccino", "Mont Blanc", "V60"];

/** Harga di sini = harga botol (ribuan), sama seperti HTML asli. */
const CATALOG: Cat[] = [
	[
		"Abby’s Signature",
		[
			["Kopsu Abbys", 20, "Espresso + susu + krimer + aren", "Ar2,M3,E2", 1],
			[
				"Butterscotch Seasalt",
				22,
				"Espresso + susu + sirup butterscotch + foam seasalt",
				"Bs2,M3,E2,F1",
				1,
			],
			["Rhum Latte", 22, "Espresso + susu + sirup rhum", "Rh2,M3,E2", 1],
			[
				"Mont Blanc",
				25,
				"Espresso + jus jeruk + gula + foam jeruk",
				"Oj3,E2,Of1.2",
				0,
			],
		],
	],
	[
		"Latte Series",
		[
			["Latte", 20, "Espresso + susu + gula", "M3,E2", 1],
			[
				"Cappuccino",
				25,
				"Espresso + susu + foam + choco powder + gula",
				"M2.5,E2,F1.5,Cp.5",
				1,
			],
			[
				"Mocha Latte",
				25,
				"Espresso + choco powder + susu + gula",
				"Dc1.5,M3,E2",
				1,
			],
			["Oat Latte", 20, "Espresso + susu oat + gula", "Om3,E2", 0],
			[
				"Hazelnut Latte",
				22,
				"Espresso + susu + sirup hazelnut",
				"Ha2,M3,E2",
				1,
			],
			[
				"Caramel Machiato",
				22,
				"Espresso + susu + sirup caramel + foam + saus caramel",
				"Ca2,M3,E2,F1,Cs.6",
				1,
			],
			[
				"Salted Caramel Latte",
				22,
				"Espresso + susu + sirup salted caramel",
				"Sc2,M3,E2",
				1,
			],
		],
	],
	[
		"Black Series",
		[
			["Americano", 18, "Espresso + air + gula", "W4,E2", 0],
			["Peachcano", 18, "Espresso + sirup peach + air", "Pe1.5,W3,E2", 0],
			["Lycheecano", 18, "Espresso + sirup lychee + air", "Ly1.5,W3,E2", 0],
			["Applericano", 18, "Espresso + sirup apple + air", "Ap1.5,W3,E2", 0],
		],
	],
	["Manual Brew", [["V60", 30, "Kopi seduh manual V60", "E5", 0]]],
	[
		"Matcha Series",
		[
			["Matcha Latte", 22, "Matcha + susu + gula", "M3,Mt2", 1],
			[
				"Matcha Seasalt",
				22,
				"Matcha + susu + gula + foam seasalt",
				"M3,Mt2,F1.2",
				1,
			],
			["Matcha Berry", 22, "Matcha + strawberry purée + susu", "St2,M3,Mt2", 1],
			["Dirty Matcha", 22, "Espresso + matcha + susu + gula", "M3,Mt2,E1.5", 1],
			[
				"Blue Matcha",
				22,
				"Matcha + sirup blue lagoon (rasa jeruk) + susu",
				"Bl2,M3,Mt2",
				1,
			],
		],
	],
	[
		"Choco Series",
		[
			["Dark Choco", 22, "Dark choco + susu + gula", "M3,Dc3", 1],
			["Choco Rhum", 22, "Dark choco + sirup rhum + susu", "Rh2,M3,Dc2", 1],
			["Choco Mint", 22, "Dark choco + sirup mint + susu", "Mn2,M3,Dc2", 1],
			[
				"Hazelnut Choco",
				22,
				"Dark choco + sirup hazelnut + susu",
				"Ha2,M3,Dc2",
				1,
			],
			[
				"Cookies N Cream",
				22,
				"Susu + sirup vanilla + remahan biskuit hitam",
				"Va2,M4,Co1.5",
				1,
			],
		],
	],
	[
		"Teh",
		[
			["Teh Tarik", 20, "Susu + teh + SKM", "Sk1.5,M2,Te2", 0],
			["Es Teh", 8, "Teh + gula", "Te5", 0],
			["Peach Tea", 18, "Teh + sirup peach", "Pe1.5,Te4", 0],
			["Lychee Tea", 18, "Teh + sirup lychee", "Ly1.5,Te4", 0],
			["Mango Tea", 18, "Teh + sirup mango", "Mg1.5,Te4", 0],
			["Berries Tea", 18, "Teh + sirup berries", "St1.5,Te4", 0],
			["Green Apple Tea", 18, "Teh + sirup green apple", "Ap1.5,Te4", 0],
		],
	],
	[
		"Snack",
		[
			["Ropang", 17, "", "", 0],
			["Bubble Chicken", 25, "", "", 0],
			["French Fries", 15, "", "", 0],
			["Indomie Goreng", 15, "", "", 0],
		],
	],
];

export function slugify(s: string): string {
	return s
		.toLowerCase()
		.replace(/[’']/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

function build(): Product[] {
	const out: Product[] = [];
	let sort = 0;
	for (const [label, rows] of CATALOG) {
		for (const [name, price, desc, glass, milk] of rows) {
			const isDrink = glass !== "";
			const v60 = name === "V60";
			out.push({
				id: slugify(name),
				name,
				description: desc,
				category: slugify(label),
				categoryLabel: label,
				cupPrice: (CUP_PRICE[name] ?? price) * 1000,
				bottlePrice: price * 1000,
				glass,
				milk: milk === 1,
				espresso: /espresso/i.test(desc),
				foam:
					!isDrink || v60 || label === "Teh" ? 0
					: /foam/i.test(desc) ? 2
					: 1,
				sugar:
					!isDrink ? 0
					: /gula/i.test(desc) ? 1
					: /sirup|aren|purée/i.test(desc) ? 2
					: 0,
				noBottle: NO_BOTTLE.includes(name),
				v60,
				available: true,
				sort: sort++,
			});
		}
	}
	return out;
}

/** Katalog bawaan. Dipakai saat Firebase belum dikonfigurasi, dan sebagai sumber `npm run seed`. */
export const MENU: Product[] = build();
