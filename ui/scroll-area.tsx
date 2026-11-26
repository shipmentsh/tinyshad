import type * as React from "react";

import { cn } from "./lib/cn";

function ScrollArea({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      tabIndex={0}
      data-slot="scroll-area"
      className={cn("relative overflow-auto", className)}
      {...props}
    />
  );
}

export { ScrollArea };
