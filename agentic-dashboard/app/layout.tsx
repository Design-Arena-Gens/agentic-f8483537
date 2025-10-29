import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ReceiptProvider } from "@/components/providers/receipt-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "AI Finance Nexus",
  description:
    "Next-gen AI Finance Dashboard blending intelligent insights, collaboration, and futuristic fintech aesthetics."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${orbitron.variable} bg-sapphire-600`}>
        <ThemeProvider>
          <ReceiptProvider>
            {children}
          </ReceiptProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
