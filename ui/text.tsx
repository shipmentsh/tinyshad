import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";

const textVariants = cva("", {
  variants: {
    variant: {
      default: "",
      muted: "text-muted-foreground",
    },
    size: {
      default: "",
      sm: "text-sm",
      lg: "text-lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

function Text({
  className,
  variant = "default",
  size = "default",
  as = "p",
  ...props
}: React.ComponentProps<"p"> & VariantProps<typeof textVariants> & { as?: "p" | "span" | "div" }) {
  const Tag = as as "p";
  return (
    <Tag
      data-slot="text"
      data-variant={variant}
      data-size={size}
      className={cn(textVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Text };
