import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SmileFirst Dental Clinic | Painless Dentistry | Ahmedabad",
  description:
    "Expert dental care in Ahmedabad. Painless procedures, smile makeovers, implants & braces. EMI available. Book free consultation: +91 98765 12345",
  keywords:
    "dental clinic Ahmedabad, painless dentist, teeth whitening Ahmedabad, dental implants Gujarat, braces Ahmedabad, SmileFirst dental",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
