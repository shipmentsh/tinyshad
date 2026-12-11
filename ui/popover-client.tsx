"use client";

import * as React from "react";

import { PopupContainer } from "./layer";
import { merge } from "./lib/merge";
import { leave, settle } from "./lib/motion";
import { focus, its, useMark, useRefs } from "./lib/shared";
import { usePopup, type Focus } from "./popup";

export const hydrate = "use";

function PopoverButton(props: React.ComponentProps<"button">) {
  const { name, id, open } = usePopup();
  return (
    <button
      type="button"
      popoverTarget={id}
      aria-haspopup="dialog"
      aria-expanded={open}
      {...merge({ onClick: focus, style: { anchorName: `--${name}` } }, props)}
    />
  );
}

const focusable =
  ":is(a[href], button:enabled, input:enabled, select:enabled, textarea:enabled):not([type=hidden], [tabindex='-1'])";

type PopoverPanelProps = React.ComponentProps<"div"> & {
  initialFocus?: Focus;
  finalFocus?: Focus;
  side: string;
};

function PopoverPanel({
  initialFocus,
  finalFocus,
  side,
  ref: theirs,
  ...props
}: PopoverPanelProps) {
  const popup = usePopup();
  const { name, id, setId, open, controlled, changed, toggles, labels } = popup;
  const ref = popup.ref as React.RefObject<HTMLDivElement | null>;
  useMark(setId, props.id);
  // The browser can open it before this starts.
  React.useLayoutEffect(() => {
    if (ref.current!.matches(":popover-open")) changed(true);
  }, []);
  React.useLayoutEffect(() => {
    if (open || controlled) ref.current!.togglePopover(open);
  }, [ref, open, controlled, toggles]);
  function toggling(event: React.ToggleEvent) {
    const trigger = document.querySelector(`[popovertarget="${CSS.escape(id)}"]`);
    if (event.newState !== "open") void leave(ref.current!);
    else if (trigger) settle(ref.current!, trigger, side, props.style!.positionArea as string);
  }
  function toggled(event: React.ToggleEvent) {
    const shown = event.newState === "open";
    changed(shown);
    if (!shown) return finalFocus?.current?.focus();
    const all = [...ref.current!.querySelectorAll<HTMLElement>(focusable)];
    const first = all.find((one) => one.checkVisibility({ visibilityProperty: true }));
    (initialFocus?.current ?? first ?? ref.current!).focus();
  }
  function left({ relatedTarget: to }: React.FocusEvent) {
    const trigger = to?.matches(`[popovertarget="${CSS.escape(id)}"]`);
    if (to && !trigger && !ref.current!.contains(to)) ref.current!.hidePopover();
  }
  return (
    <PopupContainer.Provider value={ref}>
      <div
        id={id}
        ref={useRefs(ref, theirs)}
        popover="auto"
        role="dialog"
        data-side={side}
        tabIndex={-1}
        {...labels}
        {...merge(
          {
            onBeforeToggle: its(toggling),
            onToggle: its(toggled),
            onBlur: left,
            style: { positionAnchor: `--${name}` },
            className: "popup",
          },
          props,
        )}
      />
    </PopupContainer.Provider>
  );
}

export { PopoverButton, PopoverPanel, type PopoverPanelProps };
