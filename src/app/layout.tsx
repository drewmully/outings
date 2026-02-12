import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mully | Premium Curated Gift Boxes for Golf Outings",
  description:
    "Elevate your golf outing with premium, personalized gift boxes. Curated accessories, gourmet treats, and custom branding for unforgettable events.",
  keywords: [
    "golf outing gifts",
    "corporate golf event",
    "curated gift boxes",
    "golf tournament gifts",
    "premium golf accessories",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased grain-overlay">{children}</body>
    </html>
  );
}
