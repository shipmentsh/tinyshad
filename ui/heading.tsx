import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";

const headingVariants = cva("font-heading font-bold", {
  variants: {
    size: {
      default: "text-xl",
      sm: "",
      lg: "text-2xl",
      xl: "text-4xl",
    },
  },
});

const sizes = { 1: "lg", 2: "default", 3: "sm", 4: "sm", 5: "sm", 6: "sm" } as const;

function Heading({
  className,
  level = 1,
  size = sizes[level],
  ...props
}: React.ComponentProps<"h1"> &
  VariantProps<typeof headingVariants> & { level?: 1 | 2 | 3 | 4 | 5 | 6 }) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      data-slot="heading"
      data-size={size}
      className={cn(headingVariants({ size }), className)}
      {...props}
    />
  );
}

export { Heading };
