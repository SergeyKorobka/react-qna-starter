import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@wrksz/themes/next";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import "modern-normalize/modern-normalize.css";
import "./globals.css";
import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Recipe Box",
    template: "%s · Recipe Box",
  },
  description: "Keep your favourite recipes in one place",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body>
        <NuqsAdapter>
          <ThemeProvider attribute="data-theme">
            <Header />
            <main>{children}</main>
            <Footer />
          </ThemeProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
