import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";
import { merge } from "./lib/merge";

const switchVariants = cva(
  "peer inline-flex shrink-0 appearance-none rounded-lg border border-input p-0.5 before:aspect-square before:h-full before:rounded-lg before:bg-foreground checked:justify-end checked:border-primary checked:bg-primary checked:before:bg-primary-foreground disabled:opacity-50 aria-invalid:border-destructive forced-colors:before:bg-[CanvasText] forced-colors:checked:bg-[Highlight]",
  {
    variants: {
      size: {
        default: "h-5 w-9",
        sm: "h-4 w-7",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

function Switch({
  className,
  size = "default",
  onCheckedChange,
  inputRef,
  ref = inputRef,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "size" | "readOnly"> &
  VariantProps<typeof switchVariants> & {
    onCheckedChange?: (checked: boolean) => void;
    inputRef?: React.Ref<HTMLInputElement>;
  }) {
  return (
    <input
      ref={ref}
      type="checkbox"
      role="switch"
      data-slot="switch"
      data-size={size}
      className={cn(switchVariants({ size }), className)}
      {...merge(
        onCheckedChange && { onChange: (event) => onCheckedChange(event.target.checked) },
        props,
      )}
    />
  );
}

export { Switch };
