import { Chewy, Quicksand } from "next/font/google";
import "./globals.css";

const chewy = Chewy({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-chewy",
  display: "swap",
});

const quicksand = Quicksand({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata = {
  title: "Infinity Dog Grooming – Visakhapatnam",
  description:
    "Professional dog grooming, boarding, and pickup & drop services in Visakhapatnam. 8 years of trusted pet care.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${chewy.variable} ${quicksand.variable} scroll-smooth overflow-x-hidden`}>
      <body className="font-sans antialiased bg-[#FFF8F0] text-[#392F5A] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
