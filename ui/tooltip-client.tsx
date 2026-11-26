"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { leave, settle } from "./lib/motion";
import { useMark, useName, useRefs, useValue } from "./lib/shared";
import { OrLink, type OrLinkProps } from "./or-link";

type Delays = { delay?: number; closeDelay?: number };

const DelayContext = React.createContext<Delays>({});

function TooltipProvider({ children, ...delays }: Delays & { children?: React.ReactNode }) {
  return <DelayContext.Provider value={delays}>{children}</DelayContext.Provider>;
}

type TooltipProps = {
  children?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  disableHoverablePopup?: boolean;
};

const TooltipContext = React.createContext<{
  name: string;
  id: string;
  setId: (id: string | undefined) => void;
  open: boolean;
  change: (open: boolean, wait?: number) => void;
  disabled: boolean;
  grace: number;
} | null>(null);

function useTooltip() {
  const tooltip = React.useContext(TooltipContext);
  if (!tooltip) throw new Error("This part has to be in a Tooltip.");
  return tooltip;
}

let closeOpen: (() => void) | undefined;

function TooltipRoot({
  children,
  open: given,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  disableHoverablePopup = false,
}: TooltipProps) {
  const name = useName();
  const [id = name, setId] = React.useState<string>();
  const timer = React.useRef(0);
  const [value, setValue] = useValue(given, defaultOpen, onOpenChange);
  const open = value && !disabled;
  function change(next: boolean, wait = 0) {
    clearTimeout(timer.current);
    if (next === open || disabled) return;
    if (wait) timer.current = window.setTimeout(() => setValue(next), wait);
    else setValue(next);
  }
  React.useEffect(() => {
    if (!open) return;
    const close = () => change(false);
    function press(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close();
    }
    closeOpen?.();
    closeOpen = close;
    document.addEventListener("keydown", press, true);
    return () => {
      document.removeEventListener("keydown", press, true);
      if (closeOpen === close) closeOpen = undefined;
    };
  }, [open]);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <TooltipContext.Provider
      value={{
        name,
        id,
        setId,
        open,
        change,
        disabled,
        grace: disableHoverablePopup ? 0 : 100,
      }}
    >
      {children}
    </TooltipContext.Provider>
  );
}

type TooltipTargetProps = OrLinkProps<"button"> & Delays & { closeOnClick?: boolean };

function TooltipTarget({ delay, closeDelay, closeOnClick = true, ...props }: TooltipTargetProps) {
  const { name, id, change, disabled, grace } = useTooltip();
  const delays = React.useContext(DelayContext);
  function enter(event: React.PointerEvent) {
    if (event.pointerType === "touch") return;
    change(true, closeOpen ? 0 : (delay ?? delays.delay));
  }
  function focus(event: React.FocusEvent) {
    if (event.target.matches(":focus-visible")) change(true);
  }
  return (
    <OrLink
      tag="button"
      aria-describedby={disabled ? undefined : id}
      {...merge<React.ComponentProps<"button">>(
        {
          style: { anchorName: `--${name}` },
          onPointerEnter: enter,
          onPointerLeave: () => change(false, (closeDelay ?? delays.closeDelay ?? 0) + grace),
          onFocus: focus,
          onBlur: () => change(false),
          onClick: () => closeOnClick && change(false),
        },
        props as React.ComponentProps<"button">,
      )}
    />
  );
}

function TooltipPopup({
  side,
  ref: theirs,
  ...props
}: React.ComponentProps<"span"> & { side: string }) {
  const { name, id, setId, open, change, grace } = useTooltip();
  const ref = React.useRef<HTMLSpanElement>(null);
  useMark(setId, props.id);
  React.useLayoutEffect(() => {
    ref.current!.togglePopover(open);
  }, [open]);
  function toggling(event: React.ToggleEvent) {
    const trigger = document.querySelector(`[aria-describedby~="${id}"]`);
    if (event.newState !== "open") leave(ref.current!);
    else if (trigger) settle(ref.current!, trigger, side, props.style!.positionArea as string);
  }
  return (
    <span
      id={id}
      ref={useRefs(ref, theirs)}
      popover="manual"
      role="tooltip"
      data-side={side}
      {...merge(
        {
          onBeforeToggle: toggling,
          onPointerEnter: () => grace && change(true),
          onPointerLeave: () => change(false, grace),
          style: { positionAnchor: `--${name}` },
        },
        props,
      )}
    />
  );
}

export {
  TooltipPopup,
  TooltipProvider,
  TooltipRoot,
  TooltipTarget,
  type TooltipProps,
  type TooltipTargetProps,
};
