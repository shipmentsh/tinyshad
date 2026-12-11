"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { its, rove, useRefs, useValue } from "./lib/shared";

export const hydrate = "use";

type AccordionProps = Omit<React.ComponentProps<"div">, "defaultValue"> & {
  multiple?: boolean;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  loopFocus?: boolean;
};

// Those of an accordion in it aren't its own.
const TRIGGERS =
  "[data-slot=accordion-trigger]:not([aria-disabled], :scope [data-slot=accordion] *)";

const AccordionContext = React.createContext<{
  name?: string;
  open: string[];
  change: (value: string, open: boolean) => void;
  disabled?: boolean;
}>({ open: [], change() {} });
const DisabledContext = React.createContext<boolean | undefined>(false);

function AccordionRoot({
  multiple = false,
  value,
  defaultValue = [],
  onValueChange,
  disabled,
  orientation = "vertical",
  loopFocus,
  ...props
}: AccordionProps) {
  const name = React.useId();
  const [open, setOpen] = useValue(value, defaultValue, onValueChange);
  function change(item: string, shown: boolean) {
    if (shown === open.includes(item)) return;
    const others = multiple ? open.filter((one) => one !== item) : [];
    setOpen(shown ? [...others, item] : open.filter((one) => one !== item));
  }
  return (
    <AccordionContext.Provider
      value={{ name: multiple || value ? undefined : name, open, change, disabled }}
    >
      <div
        data-orientation={orientation}
        {...merge(
          { onKeyDown: (event) => rove(event, TRIGGERS, { orientation, loop: loopFocus }) },
          props,
        )}
      />
    </AccordionContext.Provider>
  );
}

type AccordionItemProps = Omit<React.ComponentProps<"details">, "open" | "name"> & {
  value?: string;
  disabled?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function AccordionDetails({
  value,
  disabled,
  onOpenChange,
  ref: theirs,
  ...props
}: AccordionItemProps) {
  const id = React.useId();
  const accordion = React.useContext(AccordionContext);
  const item = value ?? id;
  const off = disabled || accordion.disabled;
  const open = accordion.open.includes(item);
  const ref = React.useRef<HTMLDetailsElement>(null);
  const was = React.useRef(open);
  const forced = React.useRef(false);
  const [toggles, countToggle] = React.useReducer((count: number) => count + 1, 0);
  // It opened, but the site can say it's closed.
  React.useLayoutEffect(() => {
    if (!toggles || ref.current!.open === open) return;
    forced.current = true;
    ref.current!.open = open;
  }, [open, toggles]);
  function toggled(event: React.ToggleEvent<HTMLDetailsElement>) {
    const next = event.currentTarget.open;
    const ours = forced.current;
    forced.current = false;
    if (next === was.current) return;
    was.current = next;
    if (ours) return;
    accordion.change(item, next);
    onOpenChange?.(next);
    countToggle();
  }
  return (
    <DisabledContext.Provider value={off}>
      <details
        ref={useRefs(ref, theirs)}
        name={accordion.name}
        open={open}
        data-disabled={off || undefined}
        {...merge({ onToggle: its(toggled) }, props)}
      />
    </DisabledContext.Provider>
  );
}

function AccordionSummary(props: React.ComponentProps<"summary">) {
  const disabled = React.useContext(DisabledContext);
  function click(event: React.MouseEvent) {
    if (disabled) event.preventDefault();
  }
  return (
    <summary
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : undefined}
      {...merge({ onClick: click }, props)}
    />
  );
}

export {
  AccordionDetails,
  AccordionRoot,
  AccordionSummary,
  type AccordionItemProps,
  type AccordionProps,
};
