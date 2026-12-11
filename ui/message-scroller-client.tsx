"use client";

import {
  MessageScroller as MessageScrollerPrimitive,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "@shadcn/react/message-scroller";
import type * as React from "react";

import type { PartProps } from "./lib/shared";

export const hydrate = "visible";

function MessageScrollerProvider(
  props: React.ComponentProps<typeof MessageScrollerPrimitive.Provider>,
) {
  return <MessageScrollerPrimitive.Provider {...props} />;
}

function MessageScrollerRoot(props: PartProps<typeof MessageScrollerPrimitive.Root>) {
  return <MessageScrollerPrimitive.Root {...props} />;
}

function MessageScrollerPane(props: PartProps<typeof MessageScrollerPrimitive.Viewport>) {
  return <MessageScrollerPrimitive.Viewport {...props} />;
}

function MessageScrollerList(props: PartProps<typeof MessageScrollerPrimitive.Content>) {
  return <MessageScrollerPrimitive.Content {...props} />;
}

function MessageScrollerEntry(props: PartProps<typeof MessageScrollerPrimitive.Item>) {
  return <MessageScrollerPrimitive.Item {...props} />;
}

function MessageScrollerJump(props: PartProps<typeof MessageScrollerPrimitive.Button>) {
  return <MessageScrollerPrimitive.Button {...props} />;
}

export {
  MessageScrollerEntry,
  MessageScrollerJump,
  MessageScrollerList,
  MessageScrollerPane,
  MessageScrollerProvider,
  MessageScrollerRoot,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
};
