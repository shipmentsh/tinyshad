import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { ChevronDownIcon } from "./icons";
import { cn } from "./lib/cn";

const nativeSelectVariants = cva(
  "w-full min-w-0 appearance-none rounded-md border border-input ps-3 pe-9 aria-invalid:border-destructive",
  {
    variants: {
      size: {
        default: "h-9",
        sm: "h-8 text-sm",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

function NativeSelect({
  className,
  size = "default",
  ...props
}: Omit<React.ComponentProps<"select">, "size"> & VariantProps<typeof nativeSelectVariants>) {
  return (
    <div
      data-slot="native-select-wrapper"
      data-size={size}
      className={cn("relative w-fit has-[select:disabled]:opacity-50", className)}
    >
      <select
        data-slot="native-select"
        data-size={size}
        className={nativeSelectVariants({ size })}
        {...props}
      />
      <ChevronDownIcon
        aria-hidden
        data-slot="native-select-icon"
        className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2"
      />
    </div>
  );
}

function NativeSelectOption({ className, ...props }: React.ComponentProps<"option">) {
  return (
    <option
      data-slot="native-select-option"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

function NativeSelectOptGroup({ className, ...props }: React.ComponentProps<"optgroup">) {
  return (
    <optgroup
      data-slot="native-select-optgroup"
      className={cn("bg-[Canvas] text-[CanvasText]", className)}
      {...props}
    />
  );
}

export { NativeSelect, NativeSelectOptGroup, NativeSelectOption };
