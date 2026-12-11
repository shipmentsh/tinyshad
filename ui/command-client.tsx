"use client";

import { Command as CommandPrimitive } from "cmdk";
import * as React from "react";

import { CheckIcon, SearchIcon } from "./icons";
import { merge } from "./lib/merge";

export const hydrate = "use";

const DialogContext = React.createContext(false);

function CommandInDialog({ children }: { children?: React.ReactNode }) {
  return <DialogContext.Provider value>{children}</DialogContext.Provider>;
}

function CommandRoot(props: React.ComponentProps<typeof CommandPrimitive>) {
  const inDialog = React.useContext(DialogContext);
  // A dialog focuses the first thing in it, which is the list around the input.
  function focused({ target, currentTarget }: React.FocusEvent<HTMLDivElement>) {
    if (target === currentTarget) currentTarget.querySelector("input")?.focus();
  }
  return <CommandPrimitive {...merge(inDialog && { onFocus: focused }, props)} />;
}

function CommandInputBox(props: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div
      data-slot="command-input-wrapper"
      className="flex items-center gap-2 border-b border-border px-3"
    >
      <SearchIcon aria-hidden className="size-4 shrink-0" />
      <CommandPrimitive.Input {...props} />
    </div>
  );
}

function CommandListBox(props: React.ComponentProps<typeof CommandPrimitive.List>) {
  return <CommandPrimitive.List {...props} />;
}

function CommandEmptyBox(props: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return <CommandPrimitive.Empty {...props} />;
}

function CommandGroupBox(props: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return <CommandPrimitive.Group {...props} />;
}

function CommandSeparatorLine(props: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return <CommandPrimitive.Separator {...props} />;
}

function CommandOption({ children, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item {...props}>
      {children}
      <CheckIcon
        aria-hidden
        className="ms-auto size-4 opacity-0 group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:opacity-100"
      />
    </CommandPrimitive.Item>
  );
}

export {
  CommandEmptyBox,
  CommandGroupBox,
  CommandInDialog,
  CommandInputBox,
  CommandListBox,
  CommandOption,
  CommandRoot,
  CommandSeparatorLine,
};
