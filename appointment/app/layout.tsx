import type { Metadata } from "next";
import {Nunito } from "next/font/google";
import "./globals.css";
import { cn } from '@/lib/utils';
import { ThemeProvider } from "@/components/ui/theme-provider";

const fontSans = Nunito({
   subsets: ["latin"],
    weight: [ "400", "500", "600", "700"],
    variable: "--font-sans"

  });

export const metadata: Metadata = {
  title: "Maria_care Appointment",
  description: "A healthcare appointment booking system",
  icons: {
    icon: "/assets/icons/logo-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return ( 
    <html lang="en">
      <body className={cn('min-h-screen bg-gradient-to-b from-white to-cyan-50 text-slate-800 font-sans antialiased', fontSans.variable)}>
       <ThemeProvider
            attribute="class"
            // defaultTheme="system"
            // enableSystem
            // disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </body>
    </html>
  );
}
