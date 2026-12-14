import { cn } from "@/lib/utils";
import React from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function DoctorModalInputTextArea({
  className,
  label,
  ...props
}: {
  className?: string;
  label: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const autoId = React.useId();
  const id = props.id ?? autoId;

  const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  };

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor={id} className="text-foreground">
        {label}
      </Label>
      <Textarea
        {...props}
        id={id}
        onInput={(e) => {
          handleInput(e);
          props.onInput?.(e);
        }}
        className={cn("min-h-24 resize-none", className)}
        rows={4}
      />
    </div>
  );
}
