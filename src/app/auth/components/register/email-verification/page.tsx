import { Mail } from "lucide-react";
import { IconBadge } from "@/components/dashboard/primitives";
import { AuthCenteredLayout } from "../../auth-shell";

export default function EmailVerification() {
    return (
        <AuthCenteredLayout>
            <div className="flex flex-col items-center gap-6 text-center">
                <span className="rounded-3xl bg-primary/5 p-2.5 ring-1 ring-primary/10">
                    <IconBadge size="lg" className="size-16 rounded-2xl [&_svg]:size-8">
                        <Mail />
                    </IconBadge>
                </span>
                <div className="space-y-2">
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Controlla la tua email
                    </h1>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Ti abbiamo inviato un link per verificare il tuo indirizzo email.
                        <br />
                        Una volta verificato, potrai accedere.
                    </p>
                </div>
            </div>
        </AuthCenteredLayout>
    );
}
