/** Campo di sola lettura: va usato dentro un <dl>. */
export default function DoctorModalReadOnlyField({
  label,
  value,
}: {
  label: string;
  value: string | number | null | undefined;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-lg bg-muted/50 px-3 py-2">
      <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="text-sm font-medium break-words whitespace-pre-wrap text-foreground">{value ?? "-"}</dd>
    </div>
  );
}
