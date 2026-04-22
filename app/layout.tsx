import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LuxHomes",
  description: "Find and book luxury homes easily",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} font-dm-sans`}>
      <body suppressHydrationWarning>
        {children}
        <Toaster 
          richColors 
          position="top-right" 
          closeButton 
          expand={true}
          toastOptions={{
            style: {
              borderRadius: '16px',
              padding: '16px',
              fontSize: '14px',
              fontWeight: '500',
              fontFamily: 'var(--font-dm-sans)',
            },
          }}
        />
      </body>
    </html>
  );
}
