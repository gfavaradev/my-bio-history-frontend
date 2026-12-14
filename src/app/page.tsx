import type { Metadata } from "next";
import Home from "@/components/home/home";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { ExtensionErrorGuard } from "@/components/extension-error-guard";

const description =
  "Gestisci e condividi la tua storia clinica in modo semplice e sicuro: referti, allergie, vaccini e terapie in un unico archivio digitale, per te e per il tuo medico.";

export const metadata: Metadata = {
  title: { absolute: "My Bio History — La tua storia clinica, sempre con te" },
  description,
  openGraph: {
    title: "My Bio History — La tua storia clinica, sempre con te",
    description,
    type: "website",
    locale: "it_IT",
    siteName: "My Bio History",
    images: [{ url: "/home.png", width: 1920, height: 1080, alt: "My Bio History" }],
  },
};

export default function HomePage() {
  return (
    <>
      <ExtensionErrorGuard />
      <Navbar />
      <main className="flex-1">
        <Home />
      </main>
      <Footer />
    </>
  );
}
