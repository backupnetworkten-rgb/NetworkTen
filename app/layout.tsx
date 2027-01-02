import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";

import { AuthProvider } from "@/app/context/AuthContext";
import SessionGuard from "@/components/SessionGuard";

export const metadata: Metadata = {
  title: {
    default: "NetworkTen",
    template: "%s | NetworkTen",
  },
  description:
    "NetworkTen - Smart Networking, Surveillance, Automation & Enterprise IT Solutions",
  metadataBase: new URL("https://networkten.in"),
  applicationName: "NetworkTen",
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AppRouterCacheProvider options={{ key: "mui" }}>
          <AuthProvider>
            <Script
              id="elfsight-platform"
              src="https://elfsightcdn.com/platform.js"
              strategy="afterInteractive"
            />

            <SessionGuard>{children}</SessionGuard>
          </AuthProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}