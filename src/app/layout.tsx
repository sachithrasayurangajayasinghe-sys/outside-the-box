import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Outside the Box",
  description: "A quiet place for thoughts that arrive after dark.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>{children}</body>
    </html>
  );
}
