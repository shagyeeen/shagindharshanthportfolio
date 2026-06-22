import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const signature = Mrs_Saint_Delafield({ 
  weight: "400",
  subsets: ["latin"], 
  variable: "--font-signature" 
});

export const metadata: Metadata = {
  title: "Shagin Dharshanth | Full Stack Developer",
  description: "Portfolio of Shagin Dharshanth, a specialized Full Stack Developer building modern web experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} ${mono.variable} ${signature.variable} font-sans bg-black text-white antialiased selection:bg-purple-500/30`}>
        {children}
      </body>
    </html>
  );
}
