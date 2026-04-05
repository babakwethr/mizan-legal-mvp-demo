import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Mizan | UAE's First AI Legal Operating System",
  description: "Mizan simplifies UAE law for everyone. Ask questions in your language, submit government applications, track court cases, and protect your rights with AI.",
  keywords: ["UAE Law", "Dubai Court Case Tracking", "Visa Renewal AI", "Legal Tech UAE", "Mizan AI"],
  openGraph: {
    title: "Mizan | UAE's First AI Legal Operating System",
    description: "The complete legal operating system for residents and law firms in the UAE.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white dark:bg-black">
        {children}
      </body>
    </html>
  );
}
