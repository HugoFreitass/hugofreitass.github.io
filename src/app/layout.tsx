import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { portfolioConfig } from "@/config/portfolio.config";
import "./globals.css";

export const metadata: Metadata = {
  title: `${portfolioConfig.name} — Engenharia de Software`,
  description: portfolioConfig.description,
  applicationName: `${portfolioConfig.name} — Portfólio`,
  authors: [{ name: portfolioConfig.name }],
  creator: portfolioConfig.name,
  keywords: [
    "Estágio em Engenharia de Software",
    "Engenharia de Software",
    "Desenvolvimento Full-stack",
    "Desenvolvimento Backend",
    "Inteligência Artificial",
    "Machine Learning",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Universidade de Brasília",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: `${portfolioConfig.name} — Engenharia de Software`,
    description: portfolioConfig.description,
    siteName: `${portfolioConfig.name} — Portfólio`,
  },
  twitter: {
    card: "summary",
    title: `${portfolioConfig.name} — Engenharia de Software`,
    description: portfolioConfig.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090b10" },
    { media: "(prefers-color-scheme: light)", color: "#f4f3ef" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
