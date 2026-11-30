import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
	subsets: ["latin"],
	style: ["normal", "italic"],
	variable: "--font-fraunces",
	display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
	subsets: ["latin"],
	variable: "--font-jakarta",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Abby’s Coffee – Manis secukupnya, bahagia seutuhnya",
	description:
		"Kopi, matcha, cokelat, dan teh to-go dari Abby’s Coffee Surabaya. Pesan lewat WhatsApp, Cup atau Botol.",
};

export const viewport: Viewport = {
	themeColor: "#12241a",
	viewportFit: "cover",
	interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="id"
			className={`${fraunces.variable} ${jakarta.variable}`}>
			<body>{children}</body>
		</html>
	);
}
