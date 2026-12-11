import { cva } from "class-variance-authority";
import type * as React from "react";

import { ChevronDownIcon } from "./icons";
import { cn } from "./lib/cn";
import { Link } from "./link";
import { MenuItem, MenuList, MenuPanel, MenuRoot, MenuTrigger } from "./navigation-menu-client";

function NavigationMenu({
  className,
  align = "start",
  orientation = "horizontal",
  delay,
  closeDelay,
  ...props
}: React.ComponentProps<typeof MenuRoot> & {
  align?: "start" | "center" | "end";
  orientation?: "horizontal" | "vertical";
  delay?: number;
  closeDelay?: number;
}) {
  return (
    <MenuRoot
      data-slot="navigation-menu"
      data-align={align}
      data-orientation={orientation}
      data-delay={delay}
      data-close-delay={closeDelay}
      className={cn("group/navigation-menu flex max-w-max", className)}
      {...props}
    />
  );
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <MenuList
      data-slot="navigation-menu-list"
      className={cn(
        "flex items-center gap-1 group-data-[orientation=vertical]/navigation-menu:flex-col group-data-[orientation=vertical]/navigation-menu:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof MenuItem>) {
  return (
    <MenuItem
      data-slot="navigation-menu-item"
      className={cn(
        "relative [anchor-name:--navigation-menu-item] [anchor-scope:--navigation-menu-item]",
        className,
      )}
      {...props}
    />
  );
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger flex h-9 items-center gap-1 rounded-md px-3 hover:bg-accent data-active:bg-accent",
);

function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<"button">) {
  return (
    <MenuTrigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), className)}
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden
        className="size-4 group-aria-expanded/navigation-menu-trigger:rotate-180"
      />
    </MenuTrigger>
  );
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <MenuPanel
      data-slot="navigation-menu-content"
      className={cn(
        "z-50 my-2 max-w-[calc(100vw-1rem)] rounded-md border border-border bg-popover p-2 text-popover-foreground [position-anchor:--navigation-menu-item] [position-area:self-block-end_span-self-inline-end] [position-try-fallbacks:flip-inline] group-data-[align=center]/navigation-menu:[position-area:self-block-end_span-all] group-data-[align=end]/navigation-menu:[position-area:self-block-end_span-self-inline-start] group-data-[orientation=vertical]/navigation-menu:mx-2 group-data-[orientation=vertical]/navigation-menu:my-0 group-data-[orientation=vertical]/navigation-menu:[position-area:self-inline-end_span-self-block-end]! group-data-[orientation=vertical]/navigation-menu:[position-try-fallbacks:flip-block]!",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuLink({
  className,
  active,
  ...props
}: React.ComponentProps<typeof Link> & { active?: boolean }) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      data-slot="navigation-menu-link"
      data-active={active || undefined}
      className={cn(
        navigationMenuTriggerStyle(),
        "in-data-[slot=navigation-menu-content]:h-auto in-data-[slot=navigation-menu-content]:p-2",
        className,
      )}
      {...props}
    />
  );
}

// The content is a popover in the top layer, placed under its trigger, so these render nothing of their own.
function NavigationMenuPositioner({ children }: { children?: React.ReactNode }) {
  return children;
}

const NavigationMenuIndicator: React.FC<React.ComponentProps<"div">> = () => null;

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPositioner,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
};
