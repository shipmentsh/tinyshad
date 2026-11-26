import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";

type Count = 1 | 2 | 3 | 4 | 5 | 6;
type Size = Count | "1/3" | "2/3" | "1/4" | "3/4" | "2/5" | "3/5";
type Point = "sm" | "md" | "lg" | "xl";
type At = `${Point}:${Size}`;
type Columns =
  | `${Size}`
  | At
  | `${Size | At} ${At}`
  | `${Count} ${Point}:${Count} ${Point}:${Count}`;

const gridVariants = cva("grid grid-cols-1", {
  variants: {
    gap: {
      default: "gap-4",
      none: "gap-0",
      sm: "gap-2",
      lg: "gap-8",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
    },
  },
  defaultVariants: {
    gap: "default",
  },
});

function Grid({
  className,
  columns = "1",
  gap,
  align,
  as = "div",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof gridVariants> & { as?: "div" | "ul" | "ol"; columns?: Columns }) {
  const Tag = as as "div";
  return (
    <Tag
      data-slot="grid"
      className={cn(
        gridVariants({ gap, align }),
        columns.replace(/[\d/]+/g, (size) => `grid-cols-${size.replace("/", "-")}`),
        className,
      )}
      {...props}
    />
  );
}

export { Grid };
