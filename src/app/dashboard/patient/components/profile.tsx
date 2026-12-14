'use client';

import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CircleUser, IdCard, KeyRound, Mail } from "lucide-react"
import { IconBadge, InitialsAvatar, PageHeader } from "@/components/dashboard/primitives"

import type { PersonData, User } from "@/Types/Types";

interface PatientProfileProps {
  userData: PersonData;
  userDataAccount: User;
  setMainArea: (value: any) => void;
}

export default function PatientProfile({ userData, userDataAccount, setMainArea }: PatientProfileProps) {
  return (
    <div className="space-y-6">
      <PageHeader
        icon={<CircleUser />}
        title="Il mio profilo"
        description="I tuoi dati di accesso e anagrafici."
      />

      <Card className="gap-0 overflow-hidden py-0">
        <div className="flex flex-col gap-4 border-b bg-muted/40 p-5 sm:flex-row sm:items-center sm:p-6">
          <InitialsAvatar firstName={userData.firstName} lastName={userData.lastName} className="size-16 text-lg" />
          <div className="min-w-0 space-y-1">
            <h3 className="truncate text-xl font-semibold tracking-tight text-foreground">
              {userData.firstName} {userData.lastName}
            </h3>
            {userDataAccount?.email && (
              <p className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
                <Mail className="size-3.5 shrink-0" />
                <span className="truncate">{userDataAccount.email}</span>
              </p>
            )}
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          <section className="space-y-4">
            <h4 className="flex items-center gap-2.5 text-base font-semibold text-foreground">
              <IconBadge size="sm">
                <KeyRound />
              </IconBadge>
              Account
            </h4>

            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Info label="Username" value={userDataAccount?.username} />
              <Info label="Email" value={userDataAccount?.email} />
            </dl>
          </section>
          <Separator />
          <section className="space-y-4">
            <h4 className="flex items-center gap-2.5 text-base font-semibold text-foreground">
              <IconBadge size="sm" tone="brand">
                <IdCard />
              </IconBadge>
              Dati anagrafici
            </h4>

            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Info label="Codice Fiscale" value={userData.taxCode} />
              <Info label="Data di nascita" value={
                new Date(userData.birthday).toLocaleDateString()
              } />
              <Info label="Età" value={`${userData.age} anni`} />
              <Info label="Telefono" value={userData.phoneNumber} />
              <Info label="Comune" value={userData.municipality} />
              <Info label="Provincia" value={userData.province} />
              <Info label="Stato" value={userData.state} />
            </dl>
          </section>
        </div>
      </Card>
    </div>
  )
}
function Info({ label, value }: { label: string; value?: string }) {
  return (
    <div className="min-w-0 space-y-1 rounded-xl border bg-muted/40 p-3">
      <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="text-sm font-medium break-words text-foreground">{value || "-"}</dd>
    </div>
  )
}
