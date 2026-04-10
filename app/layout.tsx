import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InAmore | Joyería en Monterrey",
  description: "Anillos de compromiso, argollas de matrimonio y churumbelas en oro. Visítanos en Monterrey, N.L.",
  openGraph: {
    title: "InAmore | Joyería en Monterrey",
    description: "Anillos de compromiso, argollas de matrimonio y churumbelas en oro.",
    siteName: "InAmore",
    locale: "es_MX",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
