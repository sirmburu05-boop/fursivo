import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "FURSIVO — Work from anywhere. Earn through opportunity.",
    template: "%s | FURSIVO",
  },
  description: "Discover practical digital work opportunities and manage your progress with FURSIVO.",
  applicationName: "FURSIVO",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://fursivo.vercel.app"),
};

export const viewport: Viewport = {
  themeColor: "#123B2B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
