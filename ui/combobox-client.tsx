"use client";

import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox";
import * as React from "react";

import { CheckIcon, ChevronDownIcon, XIcon } from "./icons";
import { layer, PopupContainer } from "./layer";
import type { PartProps } from "./lib/shared";

export const hydrate = "use";

function ComboboxRoot<Value, Multiple extends boolean | undefined = false, Item = Value>(
  props: ComboboxPrimitive.Root.Props<Value, Multiple, Item>,
) {
  return <ComboboxPrimitive.Root {...props} />;
}

function ComboboxValue(props: React.ComponentProps<typeof ComboboxPrimitive.Value>) {
  return <ComboboxPrimitive.Value {...props} />;
}

function ComboboxButton({ children, ...props }: PartProps<typeof ComboboxPrimitive.Trigger>) {
  return (
    <ComboboxPrimitive.Trigger {...props}>
      {children}
      <ChevronDownIcon aria-hidden className="size-4" />
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxClear(props: PartProps<typeof ComboboxPrimitive.Clear>) {
  return (
    <ComboboxPrimitive.Clear aria-label="Clear" data-slot="combobox-clear" {...props}>
      <XIcon aria-hidden />
    </ComboboxPrimitive.Clear>
  );
}

/** The input, which the server part gives as the element to render. */
function ComboboxField(
  props: PartProps<typeof ComboboxPrimitive.Input> & { render: React.ReactElement },
) {
  return <ComboboxPrimitive.Input {...props} />;
}

type ComboboxPopupProps = PartProps<typeof ComboboxPrimitive.Popup> &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "anchor"
  >;

function ComboboxPopup({
  side,
  sideOffset,
  align,
  alignOffset,
  anchor,
  ...props
}: ComboboxPopupProps) {
  return (
    <ComboboxPrimitive.Portal container={React.useContext(PopupContainer)}>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        render={layer()}
      >
        <ComboboxPrimitive.Popup data-slot="combobox-content" data-chips={!!anchor} {...props} />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  );
}

function ComboboxOptions(props: PartProps<typeof ComboboxPrimitive.List>) {
  return <ComboboxPrimitive.List data-slot="combobox-list" {...props} />;
}

function ComboboxOption({ children, ...props }: PartProps<typeof ComboboxPrimitive.Item>) {
  return (
    <ComboboxPrimitive.Item data-slot="combobox-item" {...props}>
      {children}
      <ComboboxPrimitive.ItemIndicator className="absolute end-2">
        <CheckIcon aria-hidden />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxGroup(props: PartProps<typeof ComboboxPrimitive.Group>) {
  return <ComboboxPrimitive.Group data-slot="combobox-group" {...props} />;
}

function ComboboxGroupLabel(props: PartProps<typeof ComboboxPrimitive.GroupLabel>) {
  return <ComboboxPrimitive.GroupLabel data-slot="combobox-label" {...props} />;
}

function ComboboxCollection(props: React.ComponentProps<typeof ComboboxPrimitive.Collection>) {
  return <ComboboxPrimitive.Collection {...props} />;
}

function ComboboxNone(props: PartProps<typeof ComboboxPrimitive.Empty>) {
  return <ComboboxPrimitive.Empty data-slot="combobox-empty" {...props} />;
}

function ComboboxRule(props: PartProps<typeof ComboboxPrimitive.Separator>) {
  return <ComboboxPrimitive.Separator data-slot="combobox-separator" {...props} />;
}

function ComboboxChipList(props: PartProps<typeof ComboboxPrimitive.Chips>) {
  return <ComboboxPrimitive.Chips data-slot="combobox-chips" {...props} />;
}

function ComboboxChipItem(props: PartProps<typeof ComboboxPrimitive.Chip>) {
  return <ComboboxPrimitive.Chip data-slot="combobox-chip" {...props} />;
}

function ComboboxChipRemove(props: PartProps<typeof ComboboxPrimitive.ChipRemove>) {
  return (
    <ComboboxPrimitive.ChipRemove aria-label="Remove" data-slot="combobox-chip-remove" {...props}>
      <XIcon aria-hidden />
    </ComboboxPrimitive.ChipRemove>
  );
}

function ComboboxChipField(props: PartProps<typeof ComboboxPrimitive.Input>) {
  return <ComboboxPrimitive.Input data-slot="combobox-chip-input" {...props} />;
}

function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}

export {
  ComboboxButton,
  ComboboxChipField,
  ComboboxChipItem,
  ComboboxChipList,
  ComboboxChipRemove,
  ComboboxClear,
  ComboboxCollection,
  ComboboxField,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxNone,
  ComboboxOption,
  ComboboxOptions,
  ComboboxPopup,
  ComboboxRoot,
  ComboboxRule,
  ComboboxValue,
  useComboboxAnchor,
  type ComboboxPopupProps,
};
