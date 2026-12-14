"use client";

import Select, { type ClassNamesConfig, type GroupBase, type Props } from "react-select";
import { cn } from "@/lib/utils";

/**
 * Wrapper stilistico di react-select: stesse props e stesso comportamento,
 * ma aspetto allineato agli Input shadcn e ai token di tema (dark mode inclusa).
 */
function selectClassNames<Option, IsMulti extends boolean, Group extends GroupBase<Option>>(): ClassNamesConfig<
  Option,
  IsMulti,
  Group
> {
  return {
    control: ({ isFocused, isDisabled }) =>
      cn(
        "min-h-10! rounded-lg border border-input bg-card px-3 text-base shadow-xs transition-[color,box-shadow,border-color] md:text-sm dark:bg-input/30",
        isFocused && "border-ring ring-[3px] ring-ring/25",
        isDisabled && "cursor-not-allowed opacity-50",
      ),
    valueContainer: () => "gap-1 py-1",
    placeholder: () => "text-muted-foreground/70",
    singleValue: () => "text-foreground",
    input: () => "text-foreground",
    indicatorsContainer: () => "gap-0.5",
    indicatorSeparator: () => "mx-1 my-2 w-px bg-border",
    clearIndicator: () =>
      "cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive",
    dropdownIndicator: ({ isFocused }) =>
      cn(
        "cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground",
        isFocused && "text-foreground",
      ),
    menu: () =>
      "mt-1.5 overflow-hidden rounded-lg border bg-popover text-popover-foreground shadow-(--shadow-elevated) animate-in fade-in",
    menuList: () => "p-1",
    option: ({ isFocused, isSelected, isDisabled }) =>
      cn(
        "cursor-pointer rounded-md px-3 py-2 text-sm",
        isFocused && "bg-accent text-accent-foreground",
        isSelected && "bg-primary/10 font-medium text-primary",
        isDisabled && "cursor-not-allowed opacity-50",
      ),
    noOptionsMessage: () => "px-3 py-2 text-sm text-muted-foreground",
  };
}

export default function DoctorSelect<
  Option = unknown,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
>(props: Props<Option, IsMulti, Group>) {
  return (
    <Select<Option, IsMulti, Group>
      menuPlacement="auto"
      noOptionsMessage={() => "Nessuna opzione"}
      {...props}
      unstyled
      classNames={selectClassNames<Option, IsMulti, Group>()}
    />
  );
}
