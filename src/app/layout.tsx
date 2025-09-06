import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IPL T20 Dashboard - Live Match Updates & Stats",
  description:
    "Real-time IPL T20 match information, live scores, points table, and match schedule. Get the latest updates from the Indian Premier League.",
  keywords:
    "IPL, T20, cricket, live scores, points table, match schedule, Indian Premier League",
  authors: [{ name: "IPL Dashboard" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          {children}
        </div>
      </body>
    </html>
  );
}
