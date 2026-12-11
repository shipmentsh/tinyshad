import type * as React from "react";

import { anchored, type AnchorProps } from "./lib/anchor";
import { cn } from "./lib/cn";
import {
  TooltipPopup,
  TooltipRoot,
  TooltipTarget,
  type TooltipProps,
  type TooltipTargetProps,
} from "./tooltip-client";

function HoverCard(props: Omit<TooltipProps, "card" | "disableHoverablePopup">) {
  return <TooltipRoot card {...props} />;
}

function HoverCardTrigger(props: TooltipTargetProps) {
  return <TooltipTarget data-slot="hover-card-trigger" closeOnClick={false} {...props} />;
}

function HoverCardContent({
  className,
  align = "center",
  alignOffset = 4,
  side = "bottom",
  sideOffset = 4,
  style,
  ...props
}: React.ComponentProps<"span"> & AnchorProps) {
  return (
    <TooltipPopup
      data-slot="hover-card-content"
      side={side}
      data-align={align}
      style={{ ...anchored({ align, alignOffset, side, sideOffset }), ...style }}
      className={cn(
        "z-50 block w-64 rounded-md border border-border bg-popover p-4 text-popover-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
