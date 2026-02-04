import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const firaCode = Fira_Code({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "~/portfolio - Gustavo Villarroel",
  description: "Desarrollador Full-Stack. Transformo ideas en herramientas útiles, seguras y bien armadas.",
  keywords: ["desarrollador", "programación", "web development", "portafolio", "full-stack"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={firaCode.className}>
        <div className="flex min-h-screen flex-col bg-terminal-bg">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
