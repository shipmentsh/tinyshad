"use client";

import type * as React from "react";

import { merge } from "./lib/merge";
import { taken } from "./lib/shared";

export const hydrate = "use";

function focusField(event: React.MouseEvent) {
  if (taken(event, "a, button, input, select, textarea, label, dialog, [popover]")) return;
  event.currentTarget.parentElement?.querySelector<HTMLElement>("input, textarea")?.focus();
}

function FocusField(props: React.ComponentProps<"div">) {
  return <div {...merge({ onClick: focusField }, props)} />;
}

export { FocusField };
