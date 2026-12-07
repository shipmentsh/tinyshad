"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { leave } from "./lib/motion";
import { its, modified, rove, useMark, useName } from "./lib/shared";

export const start = "idle";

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
} | null>(null);

function useItem() {
  const item = React.useContext(ItemContext);
  if (!item) throw new Error("This part has to be in a NavigationMenuItem.");
  return item;
}

function MenuItem(props: React.ComponentProps<"li">) {
  const name = useName();
  const [id = name, setId] = React.useState<string>();
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef(0);
  const shownAt = React.useRef(0);
  React.useEffect(() => () => clearTimeout(timer.current), []);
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
    <ItemContext.Provider value={{ id, setId, open, setOpen, shownAt }}>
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
  const { id, setId, setOpen } = useItem();
  useMark(setId, props.id);
  function toggling(event: React.ToggleEvent<HTMLDivElement>) {
    const panel = event.currentTarget;
    if (event.newState === "open") delete panel.dataset.endingStyle;
    else void leave(panel);
  }
  function followed(event: React.MouseEvent<HTMLDivElement>) {
    if ((event.target as Element).closest("a")) event.currentTarget.hidePopover();
  }
  function toggled(event: React.ToggleEvent) {
    setOpen(event.newState === "open");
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

export { MenuItem, MenuList, MenuPanel, MenuTrigger };
