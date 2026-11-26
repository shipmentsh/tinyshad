import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";

const containerVariants = cva("mx-auto w-full px-4", {
  variants: {
    size: {
      default: "max-w-6xl",
      sm: "max-w-2xl",
      full: "",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

function Container({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof containerVariants>) {
  return (
    <div
      data-slot="container"
      data-size={size}
      className={cn(containerVariants({ size }), className)}
      {...props}
    />
  );
}

export { Container };
