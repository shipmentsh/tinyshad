import type * as React from "react";

import { anchored, type AnchorProps } from "./lib/anchor";
import { trigger, type TriggerProps } from "./lib/button-variants";
import { cn } from "./lib/cn";
import { PopoverButton, PopoverPanel, type PopoverPanelProps } from "./popover-client";
import { Popup, PopupDescription, PopupTitle, type PopupProps } from "./popup";

function Popover(props: PopupProps) {
  return <Popup {...props} />;
}

function PopoverTrigger(props: TriggerProps) {
  return <PopoverButton data-slot="popover-trigger" {...trigger(props)} />;
}

function PopoverContent({
  className,
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
  style,
  ...props
}: Omit<PopoverPanelProps, "side"> & AnchorProps) {
  return (
    <PopoverPanel
      data-slot="popover-content"
      side={side}
      data-align={align}
      style={{ ...anchored({ align, alignOffset, side, sideOffset }), ...style }}
      className={cn(
        "z-50 max-w-[calc(100vw-1rem)] rounded-md border border-border bg-popover p-4 text-popover-foreground",
        className,
      )}
      {...props}
    />
  );
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="popover-header" className={cn("grid gap-1", className)} {...props} />;
}

function PopoverTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <PopupTitle
      data-slot="popover-title"
      className={cn("font-heading font-bold", className)}
      {...props}
    />
  );
}

function PopoverDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <PopupDescription
      data-slot="popover-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

export { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger };
