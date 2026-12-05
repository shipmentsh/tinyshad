import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";

type Count = 1 | 2 | 3 | 4 | 5 | 6;
type Size = Count | "1/3" | "2/3" | "1/4" | "3/4" | "2/5" | "3/5";
type Point = "sm" | "md" | "lg" | "xl" | "2xl";
type At = `${Point}:${Size}`;
type Columns =
  | `${Size}`
  | At
  | `${Size | At} ${At}`
  | `${Count} ${Point}:${Count} ${Point}:${Count}`;

const gridVariants = cva("grid grid-cols-(--cols)", {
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

const points = {
  sm: "sm:grid-cols-(--cols-sm)",
  md: "md:grid-cols-(--cols-md)",
  lg: "lg:grid-cols-(--cols-lg)",
  xl: "xl:grid-cols-(--cols-xl)",
  "2xl": "2xl:grid-cols-(--cols-2xl)",
};

/** `2` is two equal columns, `1/3` a third and the rest. */
function tracks(part: number, whole: number) {
  if (!whole) return `repeat(${part}, minmax(0, 1fr))`;
  return `minmax(0, ${part}fr) minmax(0, ${whole - part}fr)`;
}

function Grid({
  className,
  style,
  columns = "1",
  gap,
  align,
  as = "div",
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof gridVariants> & { as?: "div" | "ul" | "ol"; columns?: Columns }) {
  const Tag = as as "div";
  const sizes = [...columns.matchAll(/(?:(\w+):)?(\d)(?:\/(\d))?/g)];
  const variables = sizes.map(([, point, part, whole]) => [
    point ? `--cols-${point}` : "--cols",
    tracks(Number(part), Number(whole)),
  ]);
  return (
    <Tag
      data-slot="grid"
      className={cn(
        gridVariants({ gap, align }),
        sizes.map(([, point]) => point && points[point as Point]).join(" "),
        className,
      )}
      style={{ "--cols": tracks(1, 0), ...Object.fromEntries(variables), ...style }}
      {...props}
    />
  );
}

export { Grid };
