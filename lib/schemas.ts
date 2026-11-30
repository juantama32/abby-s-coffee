import { z } from "zod";

const LineSchema = z.object({
	productId: z.string().min(1).max(60),
	qty: z.number().int().min(1).max(500),
	sz: z.enum(["", "Cup 400ml", "Botol 200ml"]),
	milk: z.enum(["", "Oatmilk", "Almond Milk"]),
	sugar: z.enum(["", "Less sugar", "No sugar", "Less sweet"]),
	ice: z.enum(["", "Less ice", "No ice"]),
	shot: z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]),
	foam: z.enum(["", "Foam Caramel", "Foam Vanilla", "Foam Seasalt"]),
	note: z.string().max(100).default(""),
});

export const CreateOrderInputSchema = z.object({
	items: z.array(LineSchema).min(1).max(30),
	customerName: z
		.string()
		.trim()
		.min(2)
		.max(60)
		.regex(/^[\p{L}\p{N} .,'’-]+$/u),
	address: z.string().trim().min(5).max(300),
	notes: z.string().trim().max(300).default(""),
	payment: z.enum(["dp", "full"]),
	courier: z.enum(["termurah", "grab", "shopee", "paxel", "offline"]),
	honeypot: z.string().max(0),
	formLoadedAt: z.number(),
});

export type CreateOrderInput = z.infer<typeof CreateOrderInputSchema>;

/** Bentuk dokumen `products` di Firestore. */
export const ProductDocSchema = z.object({
	name: z.string(),
	description: z.string().default(""),
	category: z.string(),
	categoryLabel: z.string(),
	cupPrice: z.number().int().nonnegative(),
	bottlePrice: z.number().int().nonnegative(),
	glass: z.string().default(""),
	milk: z.boolean().default(false),
	espresso: z.boolean().default(false),
	foam: z.union([z.literal(0), z.literal(1), z.literal(2)]).default(0),
	sugar: z.union([z.literal(0), z.literal(1), z.literal(2)]).default(0),
	noBottle: z.boolean().default(false),
	v60: z.boolean().default(false),
	available: z.boolean().default(true),
	sort: z.number().default(0),
});
