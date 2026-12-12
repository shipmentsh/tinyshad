"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { entered, leave, settle } from "./lib/motion";
import { useHydrated, useLatest, useMark, useName, useRefs, useValue } from "./lib/shared";
import { OrLink, type OrLinkProps } from "./or-link";

export const hydrate = "idle";

type Delays = { delay?: number; closeDelay?: number };

/** A provider's delays, and when one of its tooltips last closed. */
const DelayContext = React.createContext<
  Delays & { timeout?: number; group?: { closedAt: number } }
>({});

function TooltipProvider({
  children,
  ...delays
}: Delays & { timeout?: number; children?: React.ReactNode }) {
  const [group] = React.useState({ closedAt: -Infinity });
  return <DelayContext.Provider value={{ ...delays, group }}>{children}</DelayContext.Provider>;
}

type TooltipProps = {
  children?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpenChangeComplete?: (open: boolean) => void;
  disabled?: boolean;
  disableHoverablePopup?: boolean;
  /** A hover card's: its content isn't a tooltip, and it waits longer. */
  card?: boolean;
};

const TooltipContext = React.createContext<{
  name: string;
  id: string;
  setId: (id: string | undefined) => void;
  trigger: React.RefObject<HTMLElement | null>;
  open: boolean;
  change: (open: boolean, wait?: number) => void;
  complete?: (open: boolean) => void;
  disabled: boolean;
  grace: number;
  card: boolean;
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
  onOpenChangeComplete,
  disabled = false,
  disableHoverablePopup = false,
  card = false,
}: TooltipProps) {
  const name = useName();
  const trigger = React.useRef<HTMLElement>(null);
  const { group } = React.useContext(DelayContext);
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
  const changing = useLatest(change);
  React.useEffect(() => {
    if (!open) return;
    const close = () => changing(false);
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
      if (group) group.closedAt = performance.now();
    };
  }, [open, group, changing]);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <TooltipContext.Provider
      value={{
        name,
        id,
        setId,
        trigger,
        open,
        change,
        complete: onOpenChangeComplete,
        disabled,
        grace: disableHoverablePopup ? 0 : 100,
        card,
      }}
    >
      {children}
    </TooltipContext.Provider>
  );
}

type TooltipTargetProps = OrLinkProps<"button"> & Delays & { closeOnClick?: boolean };

function TooltipTarget({
  delay,
  closeDelay,
  closeOnClick = true,
  ref: theirs,
  ...props
}: TooltipTargetProps) {
  const { name, id, trigger, change, disabled, grace, card } = useTooltip();
  const delays = React.useContext(DelayContext);
  // Until this runs, browsers with interest invokers open it on their own.
  const ready = useHydrated();
  function enter(event: React.PointerEvent) {
    if (event.pointerType === "touch") return;
    const { group, timeout = 400 } = delays;
    const soon = !card && (closeOpen || (group && event.timeStamp - group.closedAt < timeout));
    change(true, soon ? 0 : (delay ?? (card ? 600 : delays.delay)));
  }
  function focus(event: React.FocusEvent) {
    if (event.target.matches(":focus-visible")) change(true);
  }
  return (
    <OrLink
      tag="button"
      ref={useRefs(trigger, theirs as React.Ref<HTMLElement>)}
      aria-describedby={disabled || card ? undefined : id}
      interestfor={ready || disabled ? undefined : id}
      {...merge<React.ComponentProps<"button">>(
        {
          style: { anchorName: `--${name}` },
          onPointerEnter: enter,
          onPointerLeave: () =>
            change(false, (closeDelay ?? (card ? 300 : (delays.closeDelay ?? 0))) + grace),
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
  const { name, id, setId, trigger, open, change, complete, grace, card } = useTooltip();
  const ref = React.useRef<HTMLSpanElement>(null);
  useMark(setId, props.id);
  React.useLayoutEffect(() => {
    ref.current!.togglePopover(open);
  }, [open]);
  function toggling(event: React.ToggleEvent<HTMLSpanElement>) {
    const popup = event.currentTarget;
    if (event.newState !== "open") void leave(popup).then(() => complete?.(false));
    else {
      if (trigger.current)
        settle(popup, trigger.current, side, props.style!.positionArea as string);
      void entered(popup).then(() => popup.matches(":popover-open") && complete?.(true));
    }
  }
  return (
    <span
      id={id}
      ref={useRefs(ref, theirs)}
      popover="manual"
      role={card ? undefined : "tooltip"}
      data-side={side}
      {...merge(
        {
          onBeforeToggle: toggling,
          onPointerEnter: () => grace && change(true),
          onPointerLeave: () => change(false, grace),
          style: { positionAnchor: `--${name}` },
          className: "popup",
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
