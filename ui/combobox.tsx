import type * as React from "react";

import {
  ComboboxButton,
  ComboboxChipField,
  ComboboxChipItem,
  ComboboxChipList,
  ComboboxChipRemove,
  ComboboxClear,
  ComboboxCollection,
  ComboboxField,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxNone,
  ComboboxOption,
  ComboboxOptions,
  ComboboxPopup,
  ComboboxRoot,
  ComboboxRule,
  ComboboxValue,
  useComboboxAnchor,
  type ComboboxPopupProps,
} from "./combobox-client";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";

const Combobox = ComboboxRoot;

function ComboboxTrigger({
  children,
  ...props
}: React.ComponentProps<typeof ComboboxButton> & ButtonVariants) {
  return (
    <ComboboxButton data-slot="combobox-trigger" {...trigger(props)}>
      {children}
    </ComboboxButton>
  );
}

function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  ...props
}: Omit<React.ComponentProps<typeof ComboboxField>, "render"> & {
  showTrigger?: boolean;
  showClear?: boolean;
}) {
  return (
    <InputGroup className={cn("w-auto", className)}>
      <ComboboxField render={<InputGroupInput disabled={disabled} />} {...props} />
      <InputGroupAddon align="inline-end">
        {showClear && (
          <ComboboxClear disabled={disabled} {...trigger({ variant: "ghost", size: "icon-xs" })} />
        )}
        {showTrigger && (
          <ComboboxTrigger
            aria-label="Open"
            variant="ghost"
            size="icon-xs"
            disabled={disabled}
            className="group-has-data-[slot=combobox-clear]/input-group:hidden"
          />
        )}
      </InputGroupAddon>
      {children}
    </InputGroup>
  );
}

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  ...props
}: ComboboxPopupProps) {
  return (
    <ComboboxPopup
      side={side}
      sideOffset={sideOffset}
      align={align}
      alignOffset={alignOffset}
      className={cn(
        "group/combobox-content flex max-h-[min(--spacing(72),var(--available-height))] w-(--anchor-width) max-w-(--available-width) flex-col rounded-md border border-border bg-popover text-popover-foreground outline-none *:data-[slot=input-group]:border-0 *:data-[slot=input-group]:border-b",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxList({ className, ...props }: React.ComponentProps<typeof ComboboxOptions>) {
  return (
    <ComboboxOptions
      className={cn("min-h-0 overflow-y-auto p-1 outline-none data-empty:p-0", className)}
      {...props}
    />
  );
}

function ComboboxItem({ className, ...props }: React.ComponentProps<typeof ComboboxOption>) {
  return (
    <ComboboxOption
      className={cn(
        "relative flex w-full items-center gap-2 rounded-sm py-1 ps-2 pe-8 outline-none select-none data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg:not([class*=size-])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxLabel({ className, ...props }: React.ComponentProps<typeof ComboboxGroupLabel>) {
  return (
    <ComboboxGroupLabel className={cn("px-2 py-1 text-muted-foreground", className)} {...props} />
  );
}

function ComboboxEmpty({ className, ...props }: React.ComponentProps<typeof ComboboxNone>) {
  return (
    <ComboboxNone
      className={cn(
        "hidden justify-center p-2 text-muted-foreground group-data-empty/combobox-content:flex",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxSeparator({ className, ...props }: React.ComponentProps<typeof ComboboxRule>) {
  return <ComboboxRule className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />;
}

function ComboboxChips({ className, ...props }: React.ComponentProps<typeof ComboboxChipList>) {
  return (
    <ComboboxChipList
      className={cn(
        "flex min-h-9 flex-wrap items-center gap-1 rounded-md border border-input px-3 py-1 has-focus-visible:outline-2 has-focus-visible:outline-ring has-aria-invalid:border-destructive has-data-[slot=combobox-chip]:px-1",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...props
}: React.ComponentProps<typeof ComboboxChipItem> & { showRemove?: boolean }) {
  return (
    <ComboboxChipItem
      className={cn(
        "flex items-center gap-1 rounded-sm bg-muted ps-2 text-sm whitespace-nowrap has-disabled:opacity-50 not-has-data-[slot=combobox-chip-remove]:pe-2",
        className,
      )}
      {...props}
    >
      {children}
      {showRemove && <ComboboxChipRemove {...trigger({ variant: "ghost", size: "icon-xs" })} />}
    </ComboboxChipItem>
  );
}

function ComboboxChipsInput({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxChipField>) {
  return <ComboboxChipField className={cn("min-w-16 flex-1 outline-none", className)} {...props} />;
}

export {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxEmpty,
  ComboboxSeparator,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
};
