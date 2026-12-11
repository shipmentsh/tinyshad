"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { leave } from "./lib/motion";
import { its, modified, rove, useMark, useName, useValue } from "./lib/shared";

export const hydrate = "idle";

type RootProps = Omit<React.ComponentProps<"nav">, "defaultValue"> & {
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
};

const RootContext = React.createContext<{
  value: string | null;
  controlled: boolean;
  reported: React.RefObject<string | null | undefined>;
  changed: (item: string, open: boolean) => void;
  toggles: number;
}>({
  value: null,
  controlled: false,
  reported: { current: undefined },
  changed: () => {},
  toggles: 0,
});

function MenuRoot({ value: given, defaultValue = null, onValueChange, ...props }: RootProps) {
  const [value, setValue] = useValue(given, defaultValue, onValueChange);
  const [toggles, countToggle] = React.useReducer((count: number) => count + 1, 0);
  // Opening one closes another, and their events can come in either order.
  const latest = React.useRef(value);
  latest.current = value;
  // The last value the menus themselves gave, which the page need not show them again.
  const reported = React.useRef<string | null>(undefined);
  function changed(item: string, open: boolean) {
    countToggle();
    const next = open ? item : latest.current === item ? null : latest.current;
    reported.current = next;
    if (next === latest.current) return;
    latest.current = next;
    setValue(next);
  }
  return (
    <RootContext.Provider
      value={{ value, controlled: given !== undefined, reported, changed, toggles }}
    >
      <nav {...props} />
    </RootContext.Provider>
  );
}

/** Where the panel that just closed was, for the one that opens after it. */
const last = new WeakMap<Element, { box: DOMRect; index: number; at: number }>();

const panels = (panel: Element) => [
  ...(panel.closest("nav")?.querySelectorAll("[data-slot=navigation-menu-content]") ?? []),
];

/** Slides an opening panel from where the last one was, when it has a transition duration. */
function slide(panel: HTMLElement) {
  const nav = panel.closest("nav");
  const from = nav && last.get(nav);
  const index = panels(panel).indexOf(panel);
  if (!from || Date.now() - from.at > 100) return;
  panel.dataset.activationDirection = index > from.index ? "right" : "left";
  const style = getComputedStyle(panel);
  const duration = parseFloat(style.transitionDuration) * 1000;
  if (!duration || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const to = panel.getBoundingClientRect();
  const size = (box: DOMRect) => ({ width: `${box.width}px`, height: `${box.height}px` });
  panel.animate(
    [
      {
        translate: `${from.box.x - to.x}px ${from.box.y - to.y}px`,
        ...size(from.box),
        overflow: "hidden",
      },
      { translate: "0 0", ...size(to), overflow: "hidden" },
    ],
    { duration, easing: style.transitionTimingFunction.split(/,(?![^(]*\))/)[0] },
  );
}

function MenuList(props: React.ComponentProps<"ul">) {
  function press(event: React.KeyboardEvent<HTMLUListElement>) {
    const item = event.target as HTMLElement;
    const orientation = event.currentTarget.closest("nav")?.dataset.orientation;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const opens = orientation !== "vertical" ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
    if (event.key === opens && item.ariaExpanded === "false" && !modified(event)) {
      event.preventDefault();
      item.click();
    } else rove(event, ":scope > li > :is(button, a)", { orientation, loop: false });
  }
  return <ul {...merge({ onKeyDown: press }, props)} />;
}

const ItemContext = React.createContext<{
  id: string;
  setId: (id: string | undefined) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  shownAt: React.RefObject<number>;
  value: string;
} | null>(null);

function useItem() {
  const item = React.useContext(ItemContext);
  if (!item) throw new Error("This part has to be in a NavigationMenuItem.");
  return item;
}

function MenuItem({ value: own, ...props }: React.ComponentProps<"li"> & { value?: string }) {
  const name = useName();
  const value = own ?? name;
  const root = React.useContext(RootContext);
  const [id = name, setId] = React.useState<string>();
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef(0);
  const shownAt = React.useRef(0);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  // A given value, and the first one, open their item.
  React.useEffect(() => {
    const given = root.controlled
      ? root.value !== root.reported.current
      : root.value === value && !root.toggles;
    if (given) show(root.value === value);
  }, [root.value, root.toggles]);
  function show(next: boolean) {
    const panel = document.getElementById(id);
    if (!panel || panel.matches(":popover-open") === next) return;
    if (next) shownAt.current = Date.now();
    panel.togglePopover(next);
  }
  function hover(event: React.PointerEvent, next: boolean) {
    if (event.pointerType !== "mouse" || (event.target as Node).nodeType !== 1) return;
    const nav = event.currentTarget.closest<HTMLElement>("nav")?.dataset;
    const wait = Number(next ? (nav?.delay ?? 50) : (nav?.closeDelay ?? 150));
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(next), wait);
  }
  function left({ currentTarget, relatedTarget }: React.FocusEvent) {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) show(false);
  }
  return (
    <ItemContext.Provider value={{ id, setId, open, setOpen, shownAt, value }}>
      <li
        {...merge(
          {
            onPointerEnter: (event) => hover(event, true),
            onPointerLeave: (event) => hover(event, false),
            onBlur: left,
          },
          props,
        )}
      />
    </ItemContext.Provider>
  );
}

function MenuTrigger(props: React.ComponentProps<"button">) {
  const { id, open, shownAt } = useItem();
  // A click right after it opened on hover would close it.
  function click(event: React.MouseEvent) {
    if (Date.now() - shownAt.current < 500) event.preventDefault();
  }
  return (
    <button
      type="button"
      popoverTarget={id}
      aria-expanded={open}
      data-popup-open={open || undefined}
      {...merge({ onClick: click }, props)}
    />
  );
}

function MenuPanel(props: React.ComponentProps<"div">) {
  const { id, setId, setOpen, value } = useItem();
  const root = React.useContext(RootContext);
  useMark(setId, props.id);
  function toggling(event: React.ToggleEvent<HTMLDivElement>) {
    const panel = event.currentTarget;
    if (event.newState === "open") {
      delete panel.dataset.endingStyle;
      return;
    }
    const nav = panel.closest("nav");
    if (nav)
      last.set(nav, {
        box: panel.getBoundingClientRect(),
        index: panels(panel).indexOf(panel),
        at: Date.now(),
      });
    void leave(panel);
  }
  function followed(event: React.MouseEvent<HTMLDivElement>) {
    if ((event.target as Element).closest("a")) event.currentTarget.hidePopover();
  }
  function toggled(event: React.ToggleEvent<HTMLDivElement>) {
    const open = event.newState === "open";
    if (open) slide(event.currentTarget);
    else delete event.currentTarget.dataset.activationDirection;
    setOpen(open);
    root.changed(value, open);
  }
  return (
    <div
      id={id}
      popover="auto"
      {...merge(
        {
          onClick: followed,
          onBeforeToggle: its(toggling),
          onToggle: its(toggled),
          className: "popup",
        },
        props,
      )}
    />
  );
}

export { MenuItem, MenuList, MenuPanel, MenuRoot, MenuTrigger };
