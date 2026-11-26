"use client";

import * as React from "react";

import { merge } from "./lib/merge";

type GroupProps = {
  name?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
};

type RadioGroupProps = Omit<React.ComponentProps<"fieldset">, keyof GroupProps> & GroupProps;

const RadioGroupContext = React.createContext<GroupProps>({});

function RadioFieldset({
  name,
  value,
  defaultValue,
  onValueChange,
  required,
  ...props
}: RadioGroupProps) {
  const id = React.useId();
  return (
    <RadioGroupContext.Provider
      value={{ name: name ?? id, value, defaultValue, onValueChange, required }}
    >
      <fieldset role="radiogroup" {...props} />
    </RadioGroupContext.Provider>
  );
}

type RadioProps = Omit<React.ComponentProps<"input">, "type" | "name" | "value"> & {
  value: string;
  inputRef?: React.Ref<HTMLInputElement>;
};

function Radio({ value, inputRef, ref = inputRef, ...props }: RadioProps) {
  const group = React.useContext(RadioGroupContext);
  const checked =
    group.value === undefined
      ? { defaultChecked: group.defaultValue === value }
      : { checked: group.value === value };
  return (
    <input
      ref={ref}
      type="radio"
      name={group.name}
      required={group.required}
      value={value}
      {...checked}
      {...merge({ onChange: () => group.onValueChange?.(value) }, props)}
    />
  );
}

export { Radio, RadioFieldset, type RadioGroupProps, type RadioProps };
