"use client";

import * as React from "react";

import { PopupContainer } from "./layer";
import { merge } from "./lib/merge";
import { leave, settle } from "./lib/motion";
import { focus, its, useLatest, useMark, useRefs } from "./lib/shared";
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
  const { name, id, setId, open, controlled, changed, toggles, labels, ref } =
    usePopup<HTMLDivElement>();
  useMark(setId, props.id);
  // The browser can open it before this starts.
  const changing = useLatest(changed);
  React.useLayoutEffect(() => {
    if (ref.current!.matches(":popover-open")) changing(true);
  }, [ref, changing]);
  React.useLayoutEffect(() => {
    if (open || controlled) ref.current!.togglePopover(open);
  }, [ref, open, controlled, toggles]);
  function toggling({ newState, currentTarget: popup }: React.ToggleEvent<HTMLDivElement>) {
    const trigger = document.querySelector(`[popovertarget="${CSS.escape(id)}"]`);
    if (newState !== "open") void leave(popup);
    else if (trigger) settle(popup, trigger, side, props.style!.positionArea as string);
  }
  function toggled({ newState, currentTarget: popup }: React.ToggleEvent<HTMLDivElement>) {
    const shown = newState === "open";
    changed(shown);
    if (!shown) return finalFocus?.current?.focus();
    const all = [...popup.querySelectorAll<HTMLElement>(focusable)];
    const first = all.find((one) => one.checkVisibility({ visibilityProperty: true }));
    (initialFocus?.current ?? first ?? popup).focus();
  }
  function left({ relatedTarget: to, currentTarget: popup }: React.FocusEvent<HTMLDivElement>) {
    const trigger = to?.matches(`[popovertarget="${CSS.escape(id)}"]`);
    if (to && !trigger && !popup.contains(to)) popup.hidePopover();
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
