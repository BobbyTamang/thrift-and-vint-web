import type { Metadata } from "next";
import "@fontsource/jost/400.css";
import "@fontsource/jost/600.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/700.css";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thrift & Vint",
  description: "Pre-loved and vintage clothing",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <Navbar />
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-stone-300 py-6 text-center text-xs uppercase tracking-[0.25em] text-stone-500">
          Thrift &amp; Vint · Wear it again
        </footer>
      </body>
    </html>
  );
}
