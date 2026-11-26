import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./lib/cn";
import { ToggleButton, type ToggleProps } from "./toggle-client";

const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md border whitespace-nowrap disabled:opacity-50 aria-invalid:border-destructive aria-pressed:bg-accent aria-pressed:text-accent-foreground [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4",
  {
    variants: {
      variant: {
        default: "border-transparent hover:bg-accent",
        outline: "border-border",
      },
      size: {
        default: "h-9 min-w-9 px-2",
        sm: "h-8 min-w-8 px-2 text-sm",
        lg: "h-10 min-w-10 px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: ToggleProps & VariantProps<typeof toggleVariants>) {
  return (
    <ToggleButton
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
