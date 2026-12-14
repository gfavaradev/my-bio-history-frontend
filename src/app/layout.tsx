import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-provider";
import ThemeSwitch from "@/components/theme-switch";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  // Se il font non è disponibile si usa il font di sistema (SF Pro, Segoe UI, Roboto) invece di Arial.
  adjustFontFallback: false,
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "My Bio History",
    template: "%s · My Bio History",
  },
  description:
    "La tua storia clinica, sempre con te. Raccogli referti, vaccini, allergie e terapie in un unico archivio digitale sicuro.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1420" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" suppressHydrationWarning className={jakarta.variable}>
      <body className="font-sans">
        <LanguageProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
            <ThemeSwitch />
            <Toaster
              position="top-center"
              toastOptions={{
                className: "!bg-card !text-card-foreground !border !border-border !shadow-lg !rounded-xl !text-sm",
              }}
            />
            <SonnerToaster position="top-center" richColors closeButton />
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
