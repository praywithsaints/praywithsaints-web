import type { Metadata } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";
import { SettingsProvider } from "@/settings/SettingsContext";
import AppShell from "@/components/AppShell";

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-eb-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pray with Saints",
  description: "Devotions & prayers — Rosary, Chaplet of Divine Mercy, Novenas, and more.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={garamond.variable}>
      <body>
        <SettingsProvider>
          <AppShell>{children}</AppShell>
        </SettingsProvider>
      </body>
    </html>
  );
}
