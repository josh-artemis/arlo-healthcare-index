import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The State of Canadian Healthcare | Arlo Health",
  description: "5.9 million Canadians don't have a family doctor. Explore the data behind Canada's healthcare crisis and the opportunity for transformation.",
  keywords: ["Canadian healthcare", "healthcare statistics", "wait times Canada", "family doctor shortage", "telehealth Canada", "Arlo Health"],
  authors: [{ name: "Arlo Health" }],
  openGraph: {
    title: "The State of Canadian Healthcare | Arlo Health",
    description: "5.9 million Canadians don't have a family doctor. Explore the data behind Canada's healthcare crisis.",
    type: "website",
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "The State of Canadian Healthcare | Arlo Health",
    description: "5.9 million Canadians don't have a family doctor. Explore the data behind Canada's healthcare crisis.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
