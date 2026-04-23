import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TireNova — Where Grip Meets Power",
  description:
    "Premium car tires engineered for drivers who refuse to compromise. Explore TireNova's high-performance tire lineup.",
  keywords: "tires, car tires, performance tires, TireNova, automotive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
