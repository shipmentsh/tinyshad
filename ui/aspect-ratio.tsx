import type * as React from "react";

import { cn } from "./lib/cn";

function AspectRatio({
  className,
  ratio,
  style,
  ...props
}: React.ComponentProps<"div"> & { ratio: number }) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ "--ratio": ratio, ...style } as React.CSSProperties}
      className={cn(
        "relative aspect-(--ratio) *:absolute *:inset-0 *:size-full *:object-cover",
        className,
      )}
      {...props}
    />
  );
}

export { AspectRatio };
