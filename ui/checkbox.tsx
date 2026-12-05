import type * as React from "react";

import { cn } from "./lib/cn";
import { merge } from "./lib/merge";

function Checkbox({
  className,
  indeterminate,
  onCheckedChange,
  inputRef,
  ref = inputRef,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "readOnly"> & {
  indeterminate?: boolean;
  inputRef?: React.Ref<HTMLInputElement>;
  onCheckedChange?: (checked: boolean) => void;
}) {
  return (
    <input
      ref={ref}
      type="checkbox"
      data-slot="checkbox"
      className={cn(
        "peer grid size-4 shrink-0 appearance-none place-content-center rounded-sm border border-input before:hidden before:size-2.5 before:bg-primary-foreground before:[clip-path:polygon(14%_44%,0_58%,40%_95%,100%_20%,85%_6%,38%_66%)] checked:border-primary checked:bg-primary checked:before:block indeterminate:border-primary indeterminate:bg-primary indeterminate:before:block indeterminate:before:h-0.5 indeterminate:before:[clip-path:none] disabled:opacity-50 aria-invalid:border-destructive forced-colors:appearance-auto",
        className,
      )}
      {...(indeterminate !== undefined && {
        ref(input: HTMLInputElement | null) {
          if (input) input.indeterminate = indeterminate;
          if (typeof ref === "function") return ref(input);
          if (ref) ref.current = input;
        },
      })}
      {...merge(
        onCheckedChange && { onChange: (event) => onCheckedChange(event.target.checked) },
        props,
      )}
    />
  );
}

export { Checkbox };
