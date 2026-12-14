import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const columns = [
  {
    title: "Piattaforma",
    links: [
      { label: "Chi siamo", href: "/#chi-siamo" },
      { label: "Come funziona", href: "/#come-funziona" },
      { label: "Servizi", href: "/#servizi" },
      { label: "Domande frequenti", href: "/#faq" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Accedi", href: "/auth" },
      { label: "Crea account", href: "/auth?mode=register" },
      { label: "Password dimenticata", href: "/auth/forgot-password" },
      { label: "Contatti", href: "/contatti" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="bg-card mt-auto border-t">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="max-w-xs space-y-4">
            <Logo href="/" />
            <p className="text-muted-foreground text-sm leading-relaxed">
              Raccogli e condividi la tua storia clinica in un unico archivio digitale, sicuro e sempre disponibile.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-foreground text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-foreground text-sm font-semibold">Contatti</h3>
            <ul className="text-muted-foreground mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="text-primary mt-0.5 size-4 shrink-0" />
                Via della Salute 123, 00100 Roma (RM)
              </li>
              <li>
                <a
                  href="tel:+390923254658"
                  className="hover:text-foreground flex items-center gap-2.5 transition-colors"
                >
                  <Phone className="text-primary size-4 shrink-0" />
                  0923-254658
                </a>
              </li>
              <li>
                <a
                  href="mailto:amministrazionemybiohistory@gmail.com"
                  className="hover:text-foreground flex items-center gap-2.5 transition-colors"
                >
                  <Mail className="text-primary size-4 shrink-0" />
                  <span>
                    amministrazionemybiohistory@
                    <wbr />
                    gmail.com
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="text-primary size-4 shrink-0" />
                Lun–Ven: 08:00–18:00
              </li>
            </ul>
          </div>
        </div>

        <div className="text-muted-foreground mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 text-sm sm:flex-row">
          <p>&copy; {new Date().getFullYear()} My Bio History. Tutti i diritti riservati.</p>
          <p className="text-xs">I tuoi dati sanitari restano tuoi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
