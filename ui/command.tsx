import type * as React from "react";

import {
  CommandEmptyBox,
  CommandGroupBox,
  CommandInDialog,
  CommandInputBox,
  CommandListBox,
  CommandOption,
  CommandRoot,
  CommandSeparatorLine,
} from "./command-client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./dialog";
import { cn } from "./lib/cn";

function Command({ className, ...props }: React.ComponentProps<typeof CommandRoot>) {
  return (
    <CommandRoot
      data-slot="command"
      className={cn(
        "flex size-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground",
        className,
      )}
      {...props}
    />
  );
}

function CommandDialog({
  className,
  children,
  title = "Command Palette",
  description = "Search for a command to run...",
  showCloseButton = false,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  className?: string;
  title?: string;
  description?: string;
  showCloseButton?: boolean;
}) {
  return (
    <Dialog {...props}>
      <DialogContent className={cn("p-0", className)} showCloseButton={showCloseButton}>
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <CommandInDialog>{children}</CommandInDialog>
      </DialogContent>
    </Dialog>
  );
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandInputBox>) {
  return (
    <CommandInputBox
      data-slot="command-input"
      className={cn("h-9 w-full outline-none disabled:opacity-50", className)}
      {...props}
    />
  );
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandListBox>) {
  return (
    <CommandListBox
      data-slot="command-list"
      className={cn(
        "max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto outline-none",
        className,
      )}
      {...props}
    />
  );
}

function CommandEmpty({ className, ...props }: React.ComponentProps<typeof CommandEmptyBox>) {
  return (
    <CommandEmptyBox
      data-slot="command-empty"
      className={cn("py-6 text-center", className)}
      {...props}
    />
  );
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandGroupBox>) {
  return (
    <CommandGroupBox
      data-slot="command-group"
      className={cn(
        "p-1 **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1 **:[[cmdk-group-heading]]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentProps<typeof CommandSeparatorLine>) {
  return (
    <CommandSeparatorLine
      aria-hidden
      data-slot="command-separator"
      className={cn("h-px bg-border", className)}
      {...props}
    />
  );
}

function CommandItem({ className, ...props }: React.ComponentProps<typeof CommandOption>) {
  return (
    <CommandOption
      data-slot="command-item"
      className={cn(
        "group/command-item flex items-center gap-2 rounded-sm px-2 py-1 select-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg:not([class*=size-])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn("ms-auto text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};
