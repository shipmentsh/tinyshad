import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";

const stackVariants = cva("flex min-w-0", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-wrap items-center",
    },
    gap: {
      default: "gap-4",
      none: "gap-0",
      sm: "gap-2",
      lg: "gap-8",
    },
    align: {
      start: "items-start",
      center: "items-center text-center",
      end: "items-end",
    },
    justify: {
      center: "justify-center",
      between: "justify-between",
      end: "justify-end",
    },
  },
  defaultVariants: {
    orientation: "vertical",
    gap: "default",
  },
});

function Stack({
  className,
  orientation = "vertical",
  gap,
  align,
  justify,
  as = "div",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof stackVariants> & { as?: "div" | "ul" | "ol" | "nav" }) {
  const Tag = as as "div";
  return (
    <Tag
      data-slot="stack"
      data-orientation={orientation}
      className={cn(stackVariants({ orientation, gap, align, justify }), className)}
      {...props}
    />
  );
}

export { Stack };
