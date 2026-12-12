"use client";

import * as React from "react";

import { first, merge } from "./lib/merge";
import { rove, tabStop, useRefs, useValue } from "./lib/shared";

export const hydrate = "visible";

type ToggleProps = Omit<React.ComponentProps<"button">, "value"> & {
  value?: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
};

type ToggleGroupProps = Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  multiple?: boolean;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  loopFocus?: boolean;
};

const ITEMS = "[aria-pressed]:enabled";

const ToggleGroupContext = React.createContext<{
  value: readonly string[];
  toggle: (item: string) => void;
  disabled?: boolean;
} | null>(null);

function ToggleButton({
  value,
  pressed: given,
  defaultPressed = false,
  onPressedChange,
  ...props
}: ToggleProps) {
  const id = React.useId();
  const item = value ?? id;
  const group = React.useContext(ToggleGroupContext);
  const [pressed, setPressed] = useValue(
    group ? group.value.includes(item) : given,
    defaultPressed,
    onPressedChange,
  );
  function toggle() {
    setPressed(!pressed);
    group?.toggle(item);
  }
  return (
    <button
      type="button"
      value={value}
      aria-pressed={pressed}
      data-pressed={pressed ? "" : undefined}
      {...merge({ onClick: toggle }, props)}
      disabled={group?.disabled || props.disabled}
    />
  );
}

function ToggleGroupRoot({
  value: given,
  defaultValue = [],
  onValueChange,
  multiple = false,
  disabled,
  orientation = "horizontal",
  loopFocus,
  ref: theirs,
  ...props
}: ToggleGroupProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const focused = React.useRef<Element | null>(null);
  const [value, setValue] = useValue<readonly string[]>(given, defaultValue, (next) =>
    onValueChange?.([...next]),
  );
  function toggle(item: string) {
    const others = multiple ? value.filter((one) => one !== item) : [];
    setValue(value.includes(item) ? others : [...others, item]);
  }
  function tab() {
    tabStop(ref.current!, ITEMS, (all) => {
      const last = all.find((one) => one === focused.current);
      return last ?? all.find((one) => one.ariaPressed === "true");
    });
  }
  React.useEffect(tab);
  function focus(event: React.FocusEvent<HTMLDivElement>) {
    if (!first(props.onFocus, event)) return;
    focused.current = event.target;
    tab();
  }
  return (
    <ToggleGroupContext.Provider value={{ value, toggle, disabled }}>
      <div
        ref={useRefs(ref, theirs)}
        role="group"
        data-orientation={orientation}
        data-multiple={multiple ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        {...merge(
          { onKeyDown: (event) => rove(event, ITEMS, { orientation, loop: loopFocus }) },
          props,
        )}
        onFocus={focus}
      />
    </ToggleGroupContext.Provider>
  );
}

export { ToggleButton, ToggleGroupRoot, type ToggleGroupProps, type ToggleProps };
