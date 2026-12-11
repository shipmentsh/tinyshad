import type * as React from "react";

import { cn } from "./lib/cn";

function ScrollArea({ className, ...props }: React.ComponentProps<"div">) {
  return (
    // Focusable, so the keyboard can scroll it.
    <div
      data-slot="scroll-area"
      tabIndex={0}
      className={cn("relative overflow-auto", className)}
      {...props}
    />
  );
}

// The area scrolls with the browser's own scrollbars, so this renders nothing.
const ScrollBar: React.FC<{ orientation?: "vertical" | "horizontal"; className?: string }> = () =>
  null;

export { ScrollArea, ScrollBar };
