"use client";

import { Menu } from "@base-ui/react/menu";
import * as React from "react";

import { CheckIcon, ChevronRightIcon } from "./icons";
import { layer, PopupContainer } from "./layer";
import type { PartProps } from "./lib/shared";
import { Link } from "./link";

export const hydrate = "use";

function DropdownMenu(props: React.ComponentProps<typeof Menu.Root>) {
  return <Menu.Root {...props} />;
}

function MenuTrigger(props: PartProps<typeof Menu.Trigger>) {
  return <Menu.Trigger {...props} />;
}

function DropdownMenuPortal(props: PartProps<typeof Menu.Portal>) {
  return <Menu.Portal container={React.useContext(PopupContainer)} {...props} />;
}

function MenuContent({
  align,
  alignOffset,
  side,
  sideOffset,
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
        render={layer()}
      >
        <Menu.Popup {...props} />
      </Menu.Positioner>
    </DropdownMenuPortal>
  );
}

function DropdownMenuGroup(props: PartProps<typeof Menu.Group>) {
  return <Menu.Group data-slot="dropdown-menu-group" {...props} />;
}

function MenuLabel(props: PartProps<typeof Menu.GroupLabel>) {
  return <Menu.GroupLabel {...props} />;
}

function MenuItem({ href, ...props }: PartProps<typeof Menu.Item> & { href?: string }) {
  return href === undefined ? (
    <Menu.Item {...props} />
  ) : (
    <Menu.LinkItem closeOnClick render={<Link href={href} />} {...(props as object)} />
  );
}

function DropdownMenuSub(props: React.ComponentProps<typeof Menu.SubmenuRoot>) {
  return <Menu.SubmenuRoot {...props} />;
}

function MenuSubTrigger({ children, ...props }: PartProps<typeof Menu.SubmenuTrigger>) {
  return (
    <Menu.SubmenuTrigger {...props}>
      {children}
      <ChevronRightIcon aria-hidden className="ms-auto rtl:rotate-180" />
    </Menu.SubmenuTrigger>
  );
}

function MenuCheckboxItem({ children, ...props }: PartProps<typeof Menu.CheckboxItem>) {
  return (
    <Menu.CheckboxItem {...props}>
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

function MenuRadioItem({ children, ...props }: PartProps<typeof Menu.RadioItem>) {
  return (
    <Menu.RadioItem {...props}>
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

function MenuSeparator(props: PartProps<typeof Menu.Separator>) {
  return <Menu.Separator {...props} />;
}

export {
  DropdownMenu,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuSub,
  MenuCheckboxItem,
  MenuContent,
  MenuItem,
  MenuLabel,
  MenuRadioItem,
  MenuSeparator,
  MenuSubTrigger,
  MenuTrigger,
};
