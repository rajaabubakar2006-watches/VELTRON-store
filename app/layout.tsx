import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VELTRON | Every Second Defines You",
  description: "Discover the VELTRON collection of timeless watches.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
