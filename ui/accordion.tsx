import * as React from "react";

import {
  AccordionDetails,
  AccordionRoot,
  AccordionSummary,
  type AccordionItemProps,
  type AccordionProps,
} from "./accordion-client";
import { ChevronDownIcon } from "./icons";
import { cn } from "./lib/cn";
import { omit } from "./lib/merge";

/** What a plain item is given, to work with no JavaScript. */
type Plain = { plain?: { name?: string; open: boolean } };

/** Whether it's only the browser's: what nothing has to watch or move between. */
function plain(props: AccordionProps) {
  const { value, onValueChange, disabled, orientation, loopFocus, children } = props;
  if (value || onValueChange || disabled || orientation || loopFocus) return false;
  return React.Children.toArray(children).every(
    (child) =>
      React.isValidElement<AccordionItemProps>(child) &&
      child.type === AccordionItem &&
      !child.props.disabled &&
      !child.props.onOpenChange,
  );
}

function Accordion({ className, ...props }: AccordionProps) {
  const name = React.useId();
  const classes = cn("flex w-full flex-col", className);
  if (!plain(props)) return <AccordionRoot data-slot="accordion" className={classes} {...props} />;
  const { multiple, defaultValue = [], children, ...rest } = props;
  return (
    <div data-orientation="vertical" data-slot="accordion" className={classes} {...rest}>
      {React.Children.map(children, (child) => {
        const item = child as React.ReactElement<AccordionItemProps & Plain>;
        const open = defaultValue.includes(item.props.value!);
        return React.cloneElement(item, { plain: { name: multiple ? undefined : name, open } });
      })}
    </div>
  );
}

function AccordionItem({ className, plain, children, ...props }: AccordionItemProps & Plain) {
  const classes = cn("border-b border-border last:border-b-0", className);
  if (!plain)
    return (
      <AccordionDetails data-slot="accordion-item" className={classes} {...props}>
        {children}
      </AccordionDetails>
    );
  return (
    <details {...plain} data-slot="accordion-item" className={classes} {...omit(props, "value")}>
      {React.Children.map(children, (child) =>
        React.isValidElement<Plain>(child) && child.type === AccordionTrigger
          ? React.cloneElement(child, { plain: plain })
          : child,
      )}
    </details>
  );
}

function AccordionTrigger({
  className,
  children,
  plain,
  ...props
}: React.ComponentProps<"summary"> & Plain) {
  const Summary = plain ? "summary" : AccordionSummary;
  return (
    <Summary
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
    </Summary>
  );
}

// What's closed stays in the page, and the browser's search finds it.
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { keepMounted?: boolean; hiddenUntilFound?: boolean }) {
  return (
    <div
      data-slot="accordion-content"
      className="overflow-hidden"
      {...omit(props, "keepMounted", "hiddenUntilFound")}
    >
      <div className={cn("pb-4", className)}>{children}</div>
    </div>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
