import type { Metadata } from "next";
import "modern-normalize/modern-normalize.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recipe Box",
  description: "Keep your favourite recipes in one place",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {/* Крок 1. Header, main з children усередині, Footer */}
        {children}
      </body>
    </html>
  );
}
