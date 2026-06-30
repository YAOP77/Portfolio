import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LangProvider } from "@/lib/lang-context";
import { LoadingScreen } from "@/components/layout/loading-screen";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Pascal Yao — Développeur Full-Stack",
    template: "%s | Pascal Yao",
  },
  description:
    "Portfolio de Pascal Yao, développeur Full-Stack spécialisé en Next.js, React et applications web modernes.",
  keywords: ["développeur", "full-stack", "Next.js", "React", "portfolio"],
  authors: [{ name: "Pascal Yao" }],
  icons: {
    icon: "/Logo/YP-Logo.png",
    shortcut: "/Logo/YP-Logo.png",
    apple: "/Logo/YP-Logo.png",
  },
  openGraph: {
    title: "Pascal Yao — Développeur Full-Stack",
    description:
      "Portfolio professionnel — applications web performantes et design soigné.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${bricolage.variable} h-full`}>
      <body className="min-h-full bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <LangProvider>
            <LoadingScreen />
            {children}
          </LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
