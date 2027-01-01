import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "./components/providers/theme-provider"; 
import ThemedToaster from "./components/providers/Themed-toaster";
import { LOGO, SITE_NAME } from "@/lib/constant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons: {
    icon: LOGO,
  },
  title: SITE_NAME,
  description: "Generate Review by AI",
  keywords: 'Online Review Generator'
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en" suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >

      <body className="min-h-full flex flex-col">
        <Provider>
          {children}
          <ThemedToaster/>
        </Provider>
      </body>
    </html>
  );
}
