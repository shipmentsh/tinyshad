import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { Input } from "./input";
import { FocusField } from "./input-group-client";
import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";
import { Textarea } from "./textarea";

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="input-group"
      className={cn(
        "group/input-group flex min-h-9 w-full min-w-0 flex-wrap items-center rounded-md border border-input has-[>textarea]:items-end has-[[data-slot=input-group-control]:focus-visible]:outline-2 has-[[data-slot=input-group-control]:focus-visible]:outline-ring has-[[aria-invalid=true]]:border-destructive has-[[data-slot=input-group-control]:disabled]:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  "flex items-center gap-2 text-muted-foreground select-none [&>svg:not([class*=size-])]:size-4",
  {
    variants: {
      align: {
        "inline-start": "order-first py-1 ps-2",
        "inline-end": "order-last py-1 pe-2",
        "block-start": "order-first w-full px-3 pt-2",
        "block-end": "order-last w-full px-3 pb-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  },
);

function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>) {
  return (
    <FocusField
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      {...props}
    />
  );
}

function InputGroupButton({
  variant = "ghost",
  size = "xs",
  ...props
}: React.ComponentProps<"button"> & {
  variant?: ButtonVariants["variant"];
  size?: "xs" | "sm" | "icon-xs" | "icon-sm";
}) {
  return <button type="button" data-slot="button" {...trigger({ variant, size, ...props })} />;
}

function InputGroupText({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-muted-foreground [&_svg:not([class*=size-])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn("w-auto flex-1 border-0 outline-none", className)}
      {...props}
    />
  );
}

function InputGroupTextarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn("w-auto flex-1 resize-none border-0 outline-none", className)}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
};
