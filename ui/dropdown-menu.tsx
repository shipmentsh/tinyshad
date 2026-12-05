"use client";

import { Menu } from "@base-ui/react/menu";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { CheckIcon, ChevronRightIcon } from "./icons";
import { layer, PopupContainer } from "./layer";
import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";
import type { PartProps } from "./lib/shared";
import { Link } from "./link";

export const start = "use";

function DropdownMenu(props: React.ComponentProps<typeof Menu.Root>) {
  return <Menu.Root {...props} />;
}

function DropdownMenuTrigger(props: PartProps<typeof Menu.Trigger> & ButtonVariants) {
  return <Menu.Trigger data-slot="dropdown-menu-trigger" {...trigger(props)} />;
}

function DropdownMenuPortal(props: PartProps<typeof Menu.Portal>) {
  return <Menu.Portal container={React.useContext(PopupContainer)} {...props} />;
}

function DropdownMenuContent({
  className,
  align = "start",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  ...props
}: PartProps<typeof Menu.Popup> &
  Pick<Menu.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">) {
  return (
    <DropdownMenuPortal>
      <Menu.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        render={layer}
      >
        <Menu.Popup
          data-slot="dropdown-menu-content"
          className={cn(
            "max-h-(--available-height) min-w-32 overflow-y-auto rounded-md border border-border bg-popover p-1 text-popover-foreground outline-none",
            className,
          )}
          {...props}
        />
      </Menu.Positioner>
    </DropdownMenuPortal>
  );
}

function DropdownMenuGroup(props: PartProps<typeof Menu.Group>) {
  return <Menu.Group data-slot="dropdown-menu-group" {...props} />;
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: PartProps<typeof Menu.GroupLabel> & { inset?: boolean }) {
  return (
    <Menu.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn("px-2 py-1 text-muted-foreground data-inset:ps-8", className)}
      {...props}
    />
  );
}

const itemVariants = cva(
  "relative flex items-center gap-2 rounded-sm px-2 py-1 outline-none select-none data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:ps-8 [&_svg:not([class*=size-])]:size-4",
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

function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  href,
  ...props
}: PartProps<typeof Menu.Item> &
  VariantProps<typeof itemVariants> & {
    href?: string;
    inset?: boolean;
  }) {
  const shared = {
    "data-slot": "dropdown-menu-item",
    "data-inset": inset,
    "data-variant": variant,
    className: cn(itemVariants({ variant }), className),
  };
  return href === undefined ? (
    <Menu.Item {...shared} {...props} />
  ) : (
    <Menu.LinkItem closeOnClick render={<Link href={href} />} {...shared} {...(props as object)} />
  );
}

function DropdownMenuSub(props: React.ComponentProps<typeof Menu.SubmenuRoot>) {
  return <Menu.SubmenuRoot {...props} />;
}

function DropdownMenuSubTrigger({
  className,
  children,
  inset,
  ...props
}: PartProps<typeof Menu.SubmenuTrigger> & { inset?: boolean }) {
  return (
    <Menu.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(itemVariants(), "data-popup-open:bg-accent", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon aria-hidden className="ms-auto rtl:rotate-180" />
    </Menu.SubmenuTrigger>
  );
}

function DropdownMenuSubContent({
  alignOffset = -4,
  side = "inline-end",
  sideOffset = 0,
  ...props
}: React.ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      alignOffset={alignOffset}
      side={side}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

function DropdownMenuCheckboxItem({
  className,
  children,
  inset,
  ...props
}: PartProps<typeof Menu.CheckboxItem> & { inset?: boolean }) {
  return (
    <Menu.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset}
      className={cn(itemVariants(), "pe-8", className)}
      {...props}
    >
      {children}
      <Menu.CheckboxItemIndicator
        data-slot="dropdown-menu-checkbox-item-indicator"
        className="absolute end-2"
      >
        <CheckIcon aria-hidden />
      </Menu.CheckboxItemIndicator>
    </Menu.CheckboxItem>
  );
}

function DropdownMenuRadioGroup(props: PartProps<typeof Menu.RadioGroup>) {
  return <Menu.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: PartProps<typeof Menu.RadioItem> & { inset?: boolean }) {
  return (
    <Menu.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset}
      className={cn(itemVariants(), "pe-8", className)}
      {...props}
    >
      {children}
      <Menu.RadioItemIndicator
        data-slot="dropdown-menu-radio-item-indicator"
        className="absolute end-2"
      >
        <CheckIcon aria-hidden />
      </Menu.RadioItemIndicator>
    </Menu.RadioItem>
  );
}

function DropdownMenuSeparator({ className, ...props }: PartProps<typeof Menu.Separator>) {
  return (
    <Menu.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  );
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("ms-auto text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
};
