"use client";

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

const ToggleGroupContext = React.createContext<VariantProps<typeof toggleVariants>>({});

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 2,
  orientation = "horizontal",
  style,
  ...props
}: ToggleGroupProps & VariantProps<typeof toggleVariants> & { spacing?: number }) {
  return (
    <ToggleGroupContext.Provider value={{ variant, size }}>
      <ToggleGroupRoot
        orientation={orientation}
        data-slot="toggle-group"
        data-variant={variant}
        data-size={size}
        data-spacing={spacing}
        style={{ "--gap": spacing, ...style } as React.CSSProperties}
        className={cn(
          "flex w-fit items-center gap-[--spacing(var(--gap))] data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[spacing=0]:*:not-first:rounded-s-none data-[spacing=0]:*:not-last:rounded-e-none data-[orientation=horizontal]:data-[spacing=0]:*:not-first:border-s-0 data-[orientation=vertical]:data-[spacing=0]:*:rounded-none data-[orientation=vertical]:data-[spacing=0]:*:not-first:border-t-0",
          className,
        )}
        {...props}
      />
    </ToggleGroupContext.Provider>
  );
}

function ToggleGroupItem({
  className,
  variant,
  size,
  ...props
}: ToggleProps & VariantProps<typeof toggleVariants>) {
  const group = React.useContext(ToggleGroupContext);
  const chosen = { variant: group.variant ?? variant, size: group.size ?? size };
  return (
    <ToggleButton
      data-slot="toggle-group-item"
      data-variant={chosen.variant}
      data-size={chosen.size}
      className={cn("shrink-0", toggleVariants(chosen), className)}
      {...props}
    />
  );
}

export { ToggleGroup, ToggleGroupItem };
