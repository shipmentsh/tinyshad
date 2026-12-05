import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent whitespace-nowrap disabled:opacity-50 aria-disabled:opacity-50 aria-invalid:border-destructive [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border-border",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        destructive: "bg-destructive text-background",
        link: "underline",
      },
      size: {
        default: "h-9 px-4",
        xs: "h-6 gap-1 px-2 text-xs",
        sm: "h-8 px-3 text-sm",
        lg: "h-10 px-6",
        icon: "size-9",
        "icon-xs": "size-6",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ButtonVariants = VariantProps<typeof buttonVariants>;
type TriggerProps = React.ComponentProps<"button"> & ButtonVariants;

/** The props of a plain button, and of a Button with a variant or a size. */
function trigger<Props extends ButtonVariants & { className?: string }>({
  variant,
  size,
  className,
  ...props
}: Props) {
  if (!variant && !size) return { ...props, className };
  return {
    "data-variant": variant ?? "default",
    "data-size": size ?? "default",
    ...props,
    className: cn(buttonVariants({ variant, size }), className),
  };
}

export { buttonVariants, trigger, type ButtonVariants, type TriggerProps };
