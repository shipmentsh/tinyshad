"use client";

import { Select as SelectPrimitive } from "@base-ui/react/select";
import * as React from "react";

import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "./icons";
import { layer, PopupContainer } from "./layer";
import type { PartProps } from "./lib/shared";

export const hydrate = "use";

const Select = SelectPrimitive.Root;

const SelectList = SelectPrimitive.List;

function SelectGroupPart(props: PartProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group {...props} />;
}

function SelectValuePart(props: PartProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value {...props} />;
}

function SelectTriggerPart({ children, ...props }: PartProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger {...props}>
      {children}
      <SelectPrimitive.Icon className="flex">
        <ChevronDownIcon aria-hidden />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectPopup({
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}: PartProps<typeof SelectPrimitive.Popup> &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal container={React.useContext(PopupContainer)}>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        render={layer()}
      >
        <SelectPrimitive.Popup data-align-trigger={alignItemWithTrigger} {...props} />
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabelPart(props: PartProps<typeof SelectPrimitive.GroupLabel>) {
  return <SelectPrimitive.GroupLabel {...props} />;
}

function SelectItemPart({ children, ...props }: PartProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item {...props}>
      <SelectPrimitive.ItemText className="flex flex-1 items-center gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute end-2">
        <CheckIcon aria-hidden />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
}

function SelectSeparatorPart(props: PartProps<typeof SelectPrimitive.Separator>) {
  return <SelectPrimitive.Separator {...props} />;
}

function SelectScrollUpPart(props: PartProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow {...props}>
      <ChevronUpIcon aria-hidden size={16} />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectScrollDownPart(props: PartProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow {...props}>
      <ChevronDownIcon aria-hidden size={16} />
    </SelectPrimitive.ScrollDownArrow>
  );
}

export {
  Select,
  SelectGroupPart,
  SelectItemPart,
  SelectLabelPart,
  SelectList,
  SelectPopup,
  SelectScrollDownPart,
  SelectScrollUpPart,
  SelectSeparatorPart,
  SelectTriggerPart,
  SelectValuePart,
};
