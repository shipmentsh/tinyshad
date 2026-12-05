import type * as React from "react";

import {
  AccordionDetails,
  AccordionRoot,
  AccordionSummary,
  type AccordionItemProps,
  type AccordionProps,
} from "./accordion-client";
import { ChevronDownIcon } from "./icons";
import { cn } from "./lib/cn";

function Accordion({ className, ...props }: AccordionProps) {
  return (
    <AccordionRoot
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <AccordionDetails
      data-slot="accordion-item"
      className={cn("border-b border-border last:border-b-0", className)}
      {...props}
    />
  );
}

function AccordionTrigger({ className, children, ...props }: React.ComponentProps<"summary">) {
  return (
    <AccordionSummary
      data-slot="accordion-trigger"
      className={cn(
        "flex items-center justify-between gap-4 py-4 aria-disabled:opacity-50 [&::-webkit-details-marker]:hidden [details[open]>&>svg:last-child]:rotate-180",
        className,
      )}
      {...props}
    >
      <h3>{children}</h3>
      <ChevronDownIcon
        aria-hidden
        size={16}
        data-slot="accordion-trigger-icon"
        className="shrink-0"
      />
    </AccordionSummary>
  );
}

// What's closed stays in the page, and the browser's search finds it.
function AccordionContent({
  className,
  children,
  keepMounted: _kept,
  hiddenUntilFound: _hidden,
  ...props
}: React.ComponentProps<"div"> & { keepMounted?: boolean; hiddenUntilFound?: boolean }) {
  return (
    <div data-slot="accordion-content" className="overflow-hidden" {...props}>
      <div className={cn("pb-4", className)}>{children}</div>
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
