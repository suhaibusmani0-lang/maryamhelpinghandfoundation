import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maryam Helping Hand Foundation | Section 8 Non-Profit (Delhi, UP, Rajasthan)",
  description:
    "Registered Section 8 Non-Profit Company (CIN: U85310DL2022NPL406323) empowering communities across Delhi, Ghaziabad, and Bharatpur through education, vocational training, ration relief, and healthcare. 12A, 80G & CSR-1 certified.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F5] text-[#0F1E25]">
        {children}
      </body>
    </html>
  );
}
