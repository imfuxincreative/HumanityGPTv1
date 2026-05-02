import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HumanityGPT — Check Before You Send",
  description:
    "Real-time workplace communication risk detection. Identify legal, tonal, and HR risks before sending messages.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
