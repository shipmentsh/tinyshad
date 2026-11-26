import type * as React from "react";

import { anchored, type AnchorProps } from "./lib/anchor";
import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";
import {
  TooltipPopup,
  TooltipProvider,
  TooltipRoot,
  TooltipTarget,
  type TooltipProps,
  type TooltipTargetProps,
} from "./tooltip-client";

function Tooltip(props: TooltipProps) {
  return <TooltipRoot {...props} />;
}

function TooltipTrigger(props: TooltipTargetProps & ButtonVariants) {
  return <TooltipTarget data-slot="tooltip-trigger" {...(trigger(props) as TooltipTargetProps)} />;
}

function TooltipContent({
  className,
  align = "center",
  alignOffset = 0,
  side = "top",
  sideOffset = 4,
  style,
  ...props
}: React.ComponentProps<"span"> & AnchorProps) {
  return (
    <TooltipPopup
      data-slot="tooltip-content"
      side={side}
      data-align={align}
      style={{ ...anchored({ align, alignOffset, side, sideOffset }), ...style }}
      className={cn(
        "z-50 flex w-fit max-w-xs items-center gap-2 rounded-md bg-foreground px-3 py-1 text-sm whitespace-normal text-background",
        className,
      )}
      {...props}
    />
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
