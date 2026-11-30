import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HAÏTI CAMPAIGN 2027",
  description: "Plateforme de gestion opérationnelle de campagne et de communication officielle.",
  applicationName: "HAÏTI CAMPAIGN 2027",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}