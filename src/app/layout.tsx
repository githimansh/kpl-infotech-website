import type { Metadata } from "next";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "KPL Infotech | ERP Software, Web Development & Industrial Training",
  description: "KPL Infotech provides ERP software, web development services and industrial training programs for businesses and students.",
  metadataBase: new URL("https://www.kplinfotech.com"),
  openGraph: {
    title: "KPL Infotech | Building Digital Solutions For Tomorrow",
    description: "ERP software, web development and hands-on industrial training.",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<FloatingWhatsApp /></body>
    </html>
  );
}
