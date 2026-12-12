"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { focus, useLatest, useValue, useWatched } from "./lib/shared";
import { ModalContent, Popup, PopupDescription, PopupTitle } from "./popup";
import { TooltipRoot, type TooltipProps } from "./tooltip-client";

export const hydrate = "idle";

const COOKIE = "sidebar_state";
const SHORTCUT = "b";
const MOBILE = "(max-width: 767px)";

function watchMobile(changed: () => void) {
  const query = matchMedia(MOBILE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
}

const isMobile = () => matchMedia(MOBILE).matches;

function useIsMobile() {
  return useWatched(watchMobile, isMobile, false);
}

type SidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  openMobile: boolean;
  setOpenMobile: React.Dispatch<React.SetStateAction<boolean>>;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextProps | null>(null);

function useSidebar() {
  const sidebar = React.useContext(SidebarContext);
  if (!sidebar) throw new Error("useSidebar must be used within a SidebarProvider.");
  return sidebar;
}

type SidebarProviderProps = React.ComponentProps<"div"> & {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function SidebarRoot({
  defaultOpen = true,
  open: given,
  onOpenChange,
  ...props
}: SidebarProviderProps) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);
  const [open, change] = useValue(given, defaultOpen, onOpenChange);
  function setOpen(to: boolean | ((open: boolean) => boolean)) {
    const next = typeof to === "function" ? to(open) : to;
    change(next);
    document.cookie = `${COOKIE}=${next}; path=/; max-age=604800`;
  }
  function toggleSidebar() {
    if (isMobile) setOpenMobile(!openMobile);
    else setOpen(!open);
  }
  const toggle = useLatest(toggleSidebar);
  React.useEffect(() => {
    function press(event: KeyboardEvent) {
      if (event.key !== SHORTCUT || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      toggle();
    }
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, [toggle]);
  return (
    <SidebarContext.Provider
      value={{
        state: open ? "expanded" : "collapsed",
        open,
        setOpen,
        openMobile,
        setOpenMobile,
        isMobile,
        toggleSidebar,
      }}
    >
      <div {...props} />
    </SidebarContext.Provider>
  );
}

function SidebarPanel({
  collapsible,
  side,
  variant,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  collapsible: "offcanvas" | "icon";
  side: "left" | "right";
  variant: "sidebar" | "floating" | "inset";
}) {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
  if (isMobile)
    return (
      <Popup open={openMobile} onOpenChange={setOpenMobile}>
        <ModalContent
          dir={props.dir}
          data-sidebar="sidebar"
          data-slot="sidebar"
          data-mobile="true"
          data-side={side}
          className="flex h-dvh max-h-none w-(--sidebar-width-mobile) flex-col overflow-y-auto border-sidebar-border bg-sidebar text-sidebar-foreground backdrop:bg-black/50 data-[side=left]:mr-auto data-[side=left]:border-r data-[side=right]:ml-auto data-[side=right]:border-l"
        >
          <PopupTitle className="sr-only">Sidebar</PopupTitle>
          <PopupDescription className="sr-only">Displays the mobile sidebar.</PopupDescription>
          {children}
        </ModalContent>
      </Popup>
    );
  return (
    <div
      data-slot="sidebar"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-side={side}
      data-variant={variant}
      className="group peer hidden w-(--sidebar-width) shrink-0 text-sidebar-foreground data-[collapsible=icon]:w-(--sidebar-width-icon) data-[collapsible=icon]:not-data-[variant=sidebar]:w-[calc(var(--sidebar-width-icon)+--spacing(4))] data-[collapsible=offcanvas]:w-0 data-[side=left]:rtl:order-last data-[side=right]:ltr:order-last md:block"
    >
      <div data-slot="sidebar-container" data-side={side} {...props}>
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          className="flex size-full flex-col overflow-hidden bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function SidebarToggle(props: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar();
  function toggle(event: React.MouseEvent<HTMLElement>) {
    focus(event);
    toggleSidebar();
  }
  return <button type="button" {...merge({ onClick: toggle }, props)} />;
}

/** A menu button's tooltip, which shows only while the sidebar is down to icons. */
function SidebarTooltip(props: TooltipProps) {
  const { state, isMobile } = useSidebar();
  return <TooltipRoot disabled={state !== "collapsed" || isMobile} {...props} />;
}

export {
  SidebarPanel,
  SidebarRoot,
  SidebarToggle,
  SidebarTooltip,
  useSidebar,
  type SidebarProviderProps,
};
