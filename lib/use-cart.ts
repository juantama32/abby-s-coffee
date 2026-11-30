"use client";

import { useSyncExternalStore } from "react";
import { cartStore } from "./cart-store";

export function useCart() {
	const lines = useSyncExternalStore(
		cartStore.subscribe,
		cartStore.getSnapshot,
		cartStore.getServerSnapshot,
	);
	return { lines, totalItems: lines.reduce((s, l) => s + l.qty, 0) };
}
