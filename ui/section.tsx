import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";

const sectionVariants = cva("", {
  variants: {
    variant: {
      default: "",
      muted: "bg-muted",
      dark: "dark bg-background text-foreground",
    },
    size: {
      default: "py-16",
      none: "",
      sm: "py-8",
      lg: "py-24",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

function Section({
  className,
  variant = "default",
  size = "default",
  as = "section",
  ...props
}: React.ComponentProps<"section"> &
  VariantProps<typeof sectionVariants> & {
    as?: "section" | "header" | "footer" | "main" | "article" | "aside" | "div";
  }) {
  const Tag = as as "section";
  return (
    <Tag
      data-slot="section"
      data-variant={variant}
      data-size={size}
      className={cn(sectionVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Section };
