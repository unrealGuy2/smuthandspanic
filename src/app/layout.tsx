import type { Metadata } from "next";
import "./globals.scss";
import Navbar from "./Navbar";

export const metadata: Metadata = {
  title: "SMUTH & SPANIC LIMITED",
  description: "Engineering, construction and marine solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}