import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jules Clone",
  description: "Minimalist AI Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0a0a0a] text-white">
        {children}
      </body>
    </html>
  );
}
