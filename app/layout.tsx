import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-hero",
  display: "swap"
});

export const metadata: Metadata = {
  title: "GHOR - Find Rooms & PGs in Guwahati",
  description:
    "Find verified rooms and PGs in Guwahati. Join the GHOR waitlist and get early access before launch.",
  openGraph: {
    title: "GHOR - Find Rooms & PGs in Guwahati",
    description:
      "Find verified rooms and PGs in Guwahati. Join the GHOR waitlist and get early access before launch.",
    url: "https://ghor.app",
    siteName: "GHOR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "GHOR - Find Rooms & PGs in Guwahati",
    description:
      "Find verified rooms and PGs in Guwahati. Join the GHOR waitlist and get early access before launch."
  },
  metadataBase: new URL("https://ghor.app")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} ${playfair.variable} antialiased`}>{children}</body>
    </html>
  );
}
