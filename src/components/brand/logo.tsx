import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Logo originale del progetto (/public/logo.png: nuvola + cartella clinica con battito).
 * Il PNG ha molto margine trasparente attorno al simbolo, quindi l'immagine viene
 * leggermente ingrandita: la dimensione del box (es. "size-10") corrisponde
 * alla dimensione visibile del simbolo.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block size-10 shrink-0", className)}>
      <Image
        src="/logo.png"
        alt=""
        aria-hidden="true"
        width={128}
        height={128}
        priority
        className="pointer-events-none absolute inset-0 size-full scale-[1.45] object-contain select-none"
      />
    </span>
  );
}

type LogoProps = {
  className?: string;
  markClassName?: string;
  /** Classe per il testo (es. "text-white" su sfondi scuri) */
  textClassName?: string;
  /** Nasconde il testo e mostra solo il simbolo */
  iconOnly?: boolean;
  /** Se impostato, il logo diventa un link */
  href?: string;
  /** Mostra il simbolo su un riquadro chiaro (per sfondi blu/colorati, dove il logo si confonderebbe) */
  tile?: boolean;
};

export function Logo({ className, markClassName, textClassName, iconOnly = false, href, tile = false }: LogoProps) {
  const mark = tile ? (
    <span className="inline-flex overflow-hidden rounded-xl bg-white/95 p-1 shadow-sm ring-1 ring-black/5">
      <LogoMark className={cn("size-8", markClassName)} />
    </span>
  ) : (
    <LogoMark className={markClassName} />
  );

  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {mark}
      {!iconOnly && (
        <span className={cn("text-[15px] leading-none font-bold tracking-tight whitespace-nowrap", textClassName)}>
          My Bio <span className="text-primary">History</span>
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} aria-label="My Bio History — Home" className="rounded-lg focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none">
      {content}
    </Link>
  );
}
