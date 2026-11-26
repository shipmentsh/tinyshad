import type * as React from "react";

import { LoaderIcon } from "./icons";
import { cn } from "./lib/cn";

function Spinner({ className, ...props }: React.ComponentProps<typeof LoaderIcon>) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      data-slot="spinner"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}

export { Spinner };
