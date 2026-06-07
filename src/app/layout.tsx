import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zoho Projects Manager",
  description: "ניהול פרויקטים מ-Zoho Projects",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className="min-h-screen bg-[#f4f6f9]">{children}</body>
    </html>
  );
}
