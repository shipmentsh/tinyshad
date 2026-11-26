import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";

const alertVariants = cva(
  "relative grid w-full grid-cols-1 gap-x-3 gap-y-1 rounded-lg border border-border bg-card p-4 text-card-foreground has-[>svg]:grid-cols-[auto_1fr] has-data-[slot=alert-action]:pe-24 *:[svg]:row-span-2 *:[svg]:size-4 *:[svg]:translate-y-1",
  {
    variants: {
      variant: {
        default: "",
        destructive: "text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Alert({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      role="alert"
      data-slot="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  );
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="alert-title" className={cn("font-heading font-bold", className)} {...props} />
  );
}

function AlertDescription(props: React.ComponentProps<"div">) {
  return <div data-slot="alert-description" {...props} />;
}

function AlertAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="alert-action" className={cn("absolute end-2 top-2", className)} {...props} />
  );
}

export { Alert, AlertTitle, AlertDescription, AlertAction };
