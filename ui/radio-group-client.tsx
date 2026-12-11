"use client";

import * as React from "react";

import { merge } from "./lib/merge";

export const hydrate = "visible";

type GroupProps = {
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
  readOnly?: boolean;
};

type RadioGroupProps = Omit<React.ComponentProps<"fieldset">, keyof GroupProps> & GroupProps;

const RadioGroupContext = React.createContext<GroupProps>({});

function RadioFieldset({
  name,
  value,
  defaultValue,
  onValueChange,
  required,
  readOnly,
  ...props
}: RadioGroupProps) {
  const id = React.useId();
  return (
    <RadioGroupContext.Provider
      value={{ name: name ?? id, value, defaultValue, onValueChange, required, readOnly }}
    >
      <fieldset
        role="radiogroup"
        aria-readonly={readOnly || undefined}
        data-readonly={readOnly ? "" : undefined}
        {...props}
      />
    </RadioGroupContext.Provider>
  );
}

type RadioProps = Omit<React.ComponentProps<"input">, "type" | "name" | "value"> & {
  value: string;
  inputRef?: React.Ref<HTMLInputElement>;
};

function Radio({ value, inputRef, ref = inputRef, ...props }: RadioProps) {
  const group = React.useContext(RadioGroupContext);
  const controlled = group.value !== undefined;
  // A click, or an arrow key, would choose it.
  function stop(event: React.SyntheticEvent) {
    if (/^(click|Arrow)/.test((event as React.KeyboardEvent).key ?? event.type))
      event.preventDefault();
  }
  return (
    <input
      ref={ref}
      name={group.name}
      required={group.required}
      value={value}
      checked={controlled ? group.value === value : undefined}
      defaultChecked={controlled ? undefined : group.defaultValue === value}
      data-readonly={group.readOnly ? "" : undefined}
      {...merge(
        {
          onChange: () => group.onValueChange?.(value),
          ...(group.readOnly && { onClick: stop, onKeyDown: stop }),
        },
        props,
      )}
      type="radio"
    />
  );
}

export { Radio, RadioFieldset, type RadioGroupProps, type RadioProps };
