import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function DoctorModalInput({
  className,
  label,
  ...props
}: {
  className?: string;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const autoId = React.useId();
  const id = props.id ?? autoId;

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor={id} className="text-foreground">
        {label}
      </Label>

      <Input {...props} id={id} className={className} />
    </div>
  );
}
