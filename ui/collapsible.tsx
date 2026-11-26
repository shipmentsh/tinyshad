import type * as React from "react";

import {
  CollapsibleButton,
  CollapsiblePanel,
  CollapsibleRoot,
  type CollapsibleProps,
} from "./collapsible-client";
import { trigger, type TriggerProps } from "./lib/button-variants";

function Collapsible(props: CollapsibleProps) {
  return <CollapsibleRoot data-slot="collapsible" {...props} />;
}

function CollapsibleTrigger(props: TriggerProps) {
  return <CollapsibleButton data-slot="collapsible-trigger" {...trigger(props)} />;
}

function CollapsibleContent(props: React.ComponentProps<typeof CollapsiblePanel>) {
  return <CollapsiblePanel data-slot="collapsible-content" {...props} />;
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
