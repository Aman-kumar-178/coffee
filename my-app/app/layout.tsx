import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Cherry Tree Cafe",
  description: "Premium cafe experience with luxury vibes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        {children}
      </body>
    </html>
  );
}