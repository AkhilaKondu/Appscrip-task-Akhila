import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trendly Shopping Hub",
  description: "Best products at best prices!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
