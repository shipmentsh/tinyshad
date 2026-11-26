import type * as React from "react";

import { cn } from "./lib/cn";

function Typeset({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="typeset" className={cn("typeset", className)} {...props} />;
}

export { Typeset };
