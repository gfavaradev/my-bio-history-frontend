"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Pencil, RefreshCw, Search, ShieldUser, Stethoscope, UserRound, Users, UserX } from "lucide-react";
import { getUsers, updateUser } from "@/lib/api/users";
import { User, UserRole } from "@/Types/Types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState, InitialsAvatar, PageHeader, StatCard } from "@/components/dashboard/primitives";

/** Colore del badge per ruolo (solo presentazione). */
const roleBadgeClass: Record<string, string> = {
    [UserRole.ADMIN]: "bg-primary/10 text-primary",
    [UserRole.DOCTOR]: "bg-info/12 text-info",
    [UserRole.PATIENT]: "bg-success/12 text-success",
};

export default function AdminDashboardPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [search, setSearch] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [editData, setEditData] = useState<{
        username: string;
        email: string;
        role: UserRole;
    }>({
        username: "",
        email: "",
        role: UserRole.PATIENT,
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    async function fetchUsers() {
        setLoading(true);
        setError(null);
        try {
            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            console.error(err);
            setError("Impossibile caricare gli utenti");
        } finally {
            setLoading(false);
        }
    }

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return users;
        return users.filter((u) => {
            const username = u.username.toLowerCase();
            const email = u.email.toLowerCase();
            return username.includes(q) || email.includes(q);
        });
    }, [users, search]);

    function startEditing(user: User) {
        setEditingId(user.id);
        setEditData({
            username: user.username,
            email: user.email,
            role: user.role,
        });
    }

    function cancelEditing() {
        setEditingId(null);
    }

    async function saveUser(id: number) {
        try {
            const updatedUser = await updateUser(id, editData);

            setUsers(prev =>
                prev.map(u => (u.id === id ? { ...u, ...updatedUser } : u))
            );

            toast.success("Utente aggiornato");
            setEditingId(null);
        } catch (err) {
            console.error(err);
            toast.error("Errore di rete");
        }
    }

    const countRole = (role: UserRole) => users.filter((u) => String(u.role).toUpperCase() === role).length;

    return (
        <div className="space-y-6">
            <PageHeader
                title="Pannello Admin"
                description="Gestisci gli utenti del sistema."
                icon={<ShieldUser />}
                actions={
                    <>
                        <div className="relative w-full sm:w-72">
                            <Search
                                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                                aria-hidden="true"
                            />
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cerca per nome o email..."
                                aria-label="Cerca utenti"
                                className="pl-9"
                            />
                        </div>
                        <Button variant="outline" onClick={fetchUsers} className="hidden h-10 sm:inline-flex">
                            <RefreshCw className={cn(loading && "animate-spin")} aria-hidden="true" />
                            Aggiorna
                        </Button>
                    </>
                }
            />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard icon={<Users />} label="Utenti totali" value={loading ? "—" : users.length} />
                <StatCard icon={<UserRound />} tone="success" label="Pazienti" value={loading ? "—" : countRole(UserRole.PATIENT)} />
                <StatCard icon={<Stethoscope />} tone="info" label="Medici" value={loading ? "—" : countRole(UserRole.DOCTOR)} />
                <StatCard icon={<UserX />} tone="destructive" label="Eliminati" value={loading ? "—" : users.filter((u) => u.softDeleted).length} />
            </div>

            <div className="surface overflow-hidden">
                <div className="flex items-center justify-between gap-4 border-b px-5 py-4">
                    <div>
                        <h3 className="text-base font-semibold text-foreground">Utenti</h3>
                        <p className="text-xs text-muted-foreground">
                            {loading ? "Caricamento in corso" : `${filtered.length} ${filtered.length === 1 ? "risultato" : "risultati"}`}
                        </p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[860px] text-sm">
                        <thead className="bg-muted/50 text-xs tracking-wide text-muted-foreground uppercase">
                            <tr className="border-b">
                                <th scope="col" className="px-4 py-3 text-left font-medium">Username</th>
                                <th scope="col" className="px-4 py-3 text-left font-medium">Email</th>
                                <th scope="col" className="px-4 py-3 text-left font-medium">Ruolo</th>
                                <th scope="col" className="px-4 py-3 text-left font-medium">Creato</th>
                                <th scope="col" className="px-4 py-3 text-left font-medium">Modificato</th>
                                <th scope="col" className="px-4 py-3 text-left font-medium">Eliminato</th>
                                <th scope="col" className="px-4 py-3 text-right font-medium">Azioni</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {loading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <tr key={i} aria-hidden="true">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <Skeleton className="size-8 rounded-full" />
                                                <Skeleton className="h-4 w-28" />
                                            </div>
                                        </td>
                                        <td className="px-4 py-3"><Skeleton className="h-4 w-44" /></td>
                                        <td className="px-4 py-3"><Skeleton className="h-5 w-16 rounded-full" /></td>
                                        <td className="px-4 py-3"><Skeleton className="h-4 w-32" /></td>
                                        <td className="px-4 py-3"><Skeleton className="h-4 w-32" /></td>
                                        <td className="px-4 py-3"><Skeleton className="h-5 w-10 rounded-full" /></td>
                                        <td className="px-4 py-3"><Skeleton className="ml-auto size-8 rounded-full" /></td>
                                    </tr>
                                ))
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="p-4">
                                        <EmptyState
                                            icon={<Users />}
                                            title="Nessun utente trovato."
                                            description={search.trim() ? "Prova a modificare i termini di ricerca." : undefined}
                                        />
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((u) => (
                                    <tr key={u.id} className="transition-colors hover:bg-muted/40">
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                <InitialsAvatar firstName={u.username} className="size-8 text-xs" />
                                                <span className="font-medium text-foreground">{u.username}</span>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 break-all text-muted-foreground">{u.email}</td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={cn(
                                                    "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
                                                    roleBadgeClass[String(u.role).toUpperCase()] ?? "bg-muted text-muted-foreground"
                                                )}
                                            >
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                            {new Date(u.createdAt).toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                                            {new Date(u.updatedAt).toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3">
                                            {u.softDeleted ? (
                                                <span className="inline-flex rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-semibold text-destructive">Sì</span>
                                            ) : (
                                                <span className="inline-flex rounded-full bg-success/12 px-2.5 py-0.5 text-xs font-semibold text-success">No</span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => startEditing(u)}
                                                aria-label={`Modifica ${u.username}`}
                                                className="text-muted-foreground hover:text-primary"
                                            >
                                                <Pencil />
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
