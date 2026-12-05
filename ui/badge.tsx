import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./lib/cn";
import { OrLink, type OrLinkProps } from "./or-link";

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center gap-1 rounded-md border border-transparent px-2 text-xs/5 whitespace-nowrap [&>svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-destructive text-background",
        outline: "border-border",
        ghost: "",
        link: "underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  ...props
}: OrLinkProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <OrLink
      tag={props.onClick ? "button" : "span"}
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
