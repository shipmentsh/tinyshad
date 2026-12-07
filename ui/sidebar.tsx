import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { PanelLeftIcon } from "./icons";
import { Input } from "./input";
import { trigger, type TriggerProps } from "./lib/button-variants";
import { cn } from "./lib/cn";
import { OrLink, type OrLinkProps } from "./or-link";
import { Separator } from "./separator";
import {
  SidebarPanel,
  SidebarRoot,
  SidebarToggle,
  SidebarTooltip,
  useSidebar,
  type SidebarProviderProps,
} from "./sidebar-client";
import { Skeleton } from "./skeleton";
import { TooltipContent, TooltipTrigger } from "./tooltip";

function SidebarProvider({ className, style, ...props }: SidebarProviderProps) {
  return (
    <SidebarRoot
      data-slot="sidebar-wrapper"
      style={
        {
          "--sidebar-width": "16rem",
          "--sidebar-width-icon": "3rem",
          "--sidebar-width-mobile": "18rem",
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar",
        className,
      )}
      {...props}
    />
  );
}

function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right";
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
}) {
  if (collapsible === "none")
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "flex h-full w-(--sidebar-width) shrink-0 flex-col bg-sidebar text-sidebar-foreground",
          className,
        )}
        {...props}
      />
    );
  return (
    <SidebarPanel
      collapsible={collapsible}
      side={side}
      variant={variant}
      className={cn(
        "sticky top-0 z-10 h-svh group-data-[collapsible=offcanvas]:invisible group-data-[variant=floating]:p-2 group-data-[variant=inset]:p-2",
        variant === "sidebar" &&
          "border-sidebar-border group-data-[side=left]:border-r group-data-[side=right]:border-l",
        className,
      )}
      {...props}
    />
  );
}

function SidebarTrigger({ variant = "ghost", size = "icon-sm", ...props }: TriggerProps) {
  return (
    <SidebarToggle
      data-slot="sidebar-trigger"
      data-sidebar="trigger"
      {...trigger({ variant, size, ...props })}
    >
      <PanelLeftIcon aria-hidden className="rtl:rotate-180" />
      <span className="sr-only">Toggle Sidebar</span>
    </SidebarToggle>
  );
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <SidebarToggle
      data-slot="sidebar-rail"
      data-sidebar="rail"
      aria-label="Toggle Sidebar"
      title="Toggle Sidebar"
      tabIndex={-1}
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 group-data-[collapsible=offcanvas]:visible group-data-[side=left]:-right-4 group-data-[side=right]:-left-4 after:absolute after:inset-y-0 after:start-1/2 after:w-0.5 hover:after:bg-sidebar-border sm:flex",
        className,
      )}
      {...props}
    />
  );
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "relative flex w-full min-w-0 flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:peer-data-[state=expanded]:peer-data-[side=left]:ml-0 md:peer-data-[variant=inset]:peer-data-[state=expanded]:peer-data-[side=right]:mr-0",
        className,
      )}
      {...props}
    />
  );
}

function SidebarInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      className={cn("h-8 w-full bg-background", className)}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function SidebarSeparator({ className, ...props }: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      className={cn("mx-2 w-auto bg-sidebar-border", className)}
      {...props}
    />
  );
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className,
      )}
      {...props}
    />
  );
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
}

function SidebarGroupLabel({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "flex h-8 shrink-0 items-center gap-2 px-2 text-sidebar-foreground/65 group-data-[collapsible=icon]:hidden [&>svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function SidebarGroupAction({ className, ...props }: OrLinkProps<"button">) {
  return (
    <OrLink
      tag="button"
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
        "absolute end-3 top-3.5 flex size-5 items-center justify-center rounded-md group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function SidebarGroupContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full", className)}
      {...props}
    />
  );
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className={cn("flex w-full min-w-0 flex-col", className)}
      {...props}
    />
  );
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  );
}

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-start group-has-data-[slot=sidebar-menu-action]/menu-item:pe-8 group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground disabled:opacity-50 aria-disabled:opacity-50 data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground [&_svg]:shrink-0 [&_svg:not([class*=size-])]:size-4 [&>span:last-child]:truncate",
  {
    variants: {
      variant: {
        default: "",
        outline: "border border-sidebar-border bg-background",
      },
      size: {
        default: "h-8",
        sm: "h-7 text-sm",
        lg: "h-12 group-data-[collapsible=icon]:p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function SidebarMenuButton({
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: OrLinkProps<"button"> &
  VariantProps<typeof sidebarMenuButtonVariants> & {
    isActive?: boolean;
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  }) {
  const button = {
    "data-slot": "sidebar-menu-button",
    "data-sidebar": "menu-button",
    "data-size": size,
    "data-active": isActive || undefined,
    "aria-current": isActive && props.href !== undefined ? ("page" as const) : undefined,
    className: cn(sidebarMenuButtonVariants({ variant, size }), className),
    ...props,
  };
  if (!tooltip) return <OrLink tag="button" {...button} />;
  const { className: hidden, ...content } =
    typeof tooltip === "string" ? { children: tooltip, className: "" } : tooltip;
  return (
    <SidebarTooltip>
      <TooltipTrigger aria-describedby={undefined} {...button} />
      <TooltipContent
        side="right"
        className={cn("hidden open:hidden group-data-[collapsible=icon]:open:flex", hidden)}
        {...content}
      />
    </SidebarTooltip>
  );
}

const sidebarMenuActionVariants = cva(
  "absolute end-1 top-1.5 flex size-5 items-center justify-center rounded-md group-data-[collapsible=icon]:hidden peer-data-[size=lg]/menu-button:top-3.5 peer-data-[size=sm]/menu-button:top-1 after:absolute after:-inset-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      showOnHover: {
        true: "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 aria-expanded:opacity-100 md:opacity-0",
      },
    },
  },
);

function SidebarMenuAction({
  className,
  showOnHover = false,
  ...props
}: OrLinkProps<"button"> & { showOnHover?: boolean }) {
  return (
    <OrLink
      tag="button"
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(sidebarMenuActionVariants({ showOnHover }), className)}
      {...props}
    />
  );
}

function SidebarMenuBadge({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute end-1 top-1.5 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs select-none group-data-[collapsible=icon]:hidden peer-data-[size=lg]/menu-button:top-3.5 peer-data-[size=sm]/menu-button:top-1",
        className,
      )}
      {...props}
    />
  );
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & { showIcon?: boolean }) {
  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 px-2", className)}
      {...props}
    >
      {showIcon && <Skeleton data-sidebar="menu-skeleton-icon" className="size-4" />}
      <Skeleton data-sidebar="menu-skeleton-text" className="h-4 flex-1" />
    </div>
  );
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "ms-4 flex min-w-0 flex-col gap-1 ps-2 group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

function SidebarMenuSubButton({
  className,
  size = "md",
  isActive = false,
  ...props
}: OrLinkProps<"button"> & { size?: "sm" | "md"; isActive?: boolean }) {
  return (
    <OrLink
      tag="button"
      aria-current={isActive && props.href !== undefined ? "page" : undefined}
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive || undefined}
      className={cn(
        "flex h-7 w-full min-w-0 items-center gap-2 overflow-hidden rounded-md px-2 text-start hover:bg-sidebar-accent hover:text-sidebar-accent-foreground aria-disabled:opacity-50 data-active:bg-sidebar-accent data-[size=sm]:text-sm [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  sidebarMenuActionVariants,
  SidebarMenuBadge,
  SidebarMenuButton,
  sidebarMenuButtonVariants,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
