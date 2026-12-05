import type { VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "./lib/cn";
import { toggleVariants } from "./toggle";
import {
  ToggleButton,
  ToggleGroupRoot,
  type ToggleGroupProps,
  type ToggleProps,
} from "./toggle-client";

type Variants = VariantProps<typeof toggleVariants>;

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  style,
  children,
  ...props
}: ToggleGroupProps & Variants & { spacing?: number }) {
  return (
    <ToggleGroupRoot
      orientation={orientation}
      data-slot="toggle-group"
      data-variant={variant}
      data-size={size}
      data-spacing={spacing}
      style={{ "--gap": spacing, ...style } as React.CSSProperties}
      className={cn(
        "group/toggle-group flex w-fit items-center gap-[--spacing(var(--gap))] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[spacing=0]:*:not-first:rounded-s-none data-[spacing=0]:*:not-last:rounded-e-none data-[orientation=horizontal]:data-[spacing=0]:*:not-first:border-s-0 data-[orientation=vertical]:data-[spacing=0]:*:rounded-none data-[orientation=vertical]:data-[spacing=0]:*:not-first:border-t-0",
        className,
      )}
      {...props}
    >
      {/* The items in it take its variant and size here, so their classes are made on the server. */}
      {React.Children.map(children, (child) =>
        React.isValidElement<Variants>(child) && child.type === ToggleGroupItem
          ? React.cloneElement(child, {
              ...(variant && { variant }),
              ...(size && { size }),
            })
          : child,
      )}
    </ToggleGroupRoot>
  );
}

function ToggleGroupItem({
  className,
  variant = "default",
  size = "default",
  ...props
}: ToggleProps & Variants) {
  return (
    <ToggleButton
      data-slot="toggle-group-item"
      data-variant={variant}
      data-size={size}
      className={cn("shrink-0 focus-visible:z-10", toggleVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
