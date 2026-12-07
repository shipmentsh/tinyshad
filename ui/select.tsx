import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "./lib/cn";
import {
  Select,
  SelectGroupPart,
  SelectItemPart,
  SelectLabelPart,
  SelectList,
  SelectPopup,
  SelectScrollDownPart,
  SelectScrollUpPart,
  SelectSeparatorPart,
  SelectTriggerPart,
  SelectValuePart,
} from "./select-client";

function SelectGroup({ className, ...props }: React.ComponentProps<typeof SelectGroupPart>) {
  return <SelectGroupPart data-slot="select-group" className={cn("p-1", className)} {...props} />;
}

function SelectValue({ className, ...props }: React.ComponentProps<typeof SelectValuePart>) {
  return (
    <SelectValuePart
      data-slot="select-value"
      className={cn("flex flex-1 items-center gap-2 truncate", className)}
      {...props}
    />
  );
}

const selectTriggerVariants = cva(
  "flex w-fit items-center justify-between gap-2 rounded-md border border-input px-3 whitespace-nowrap data-disabled:opacity-50 data-placeholder:text-muted-foreground aria-invalid:border-destructive [&_svg:not([class*=size-])]:size-4",
  {
    variants: {
      size: {
        default: "h-9",
        sm: "h-8 text-sm",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

function SelectTrigger({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SelectTriggerPart> & VariantProps<typeof selectTriggerVariants>) {
  return (
    <SelectTriggerPart
      data-slot="select-trigger"
      data-size={size}
      className={cn(selectTriggerVariants({ size }), className)}
      {...props}
    />
  );
}

function SelectContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPopup>) {
  return (
    <SelectPopup
      data-slot="select-content"
      className={cn(
        "max-h-(--available-height) min-w-(--anchor-width) overflow-y-auto rounded-md border border-border bg-popover text-popover-foreground outline-none",
        className,
      )}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectList>{children}</SelectList>
      <SelectScrollDownButton />
    </SelectPopup>
  );
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectLabelPart>) {
  return (
    <SelectLabelPart
      data-slot="select-label"
      className={cn("px-2 py-1 text-muted-foreground", className)}
      {...props}
    />
  );
}

function SelectItem({ className, ...props }: React.ComponentProps<typeof SelectItemPart>) {
  return (
    <SelectItemPart
      data-slot="select-item"
      className={cn(
        "relative flex items-center gap-2 rounded-sm py-1 ps-2 pe-8 outline-none select-none data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*=size-])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectSeparatorPart>) {
  return (
    <SelectSeparatorPart
      data-slot="select-separator"
      className={cn("my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectScrollUpPart>) {
  return (
    <SelectScrollUpPart
      data-slot="select-scroll-up-button"
      className={cn("top-0 z-10 flex w-full justify-center bg-popover py-1", className)}
      {...props}
    />
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectScrollDownPart>) {
  return (
    <SelectScrollDownPart
      data-slot="select-scroll-down-button"
      className={cn("bottom-0 z-10 flex w-full justify-center bg-popover py-1", className)}
      {...props}
    />
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
