import type * as React from "react";

import { ChevronRightIcon } from "./icons";
import { cn } from "./lib/cn";
import { merge, omit } from "./lib/merge";

function Trace({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="trace"
      className={cn("flex w-full min-w-0 flex-col gap-2", className)}
      {...props}
    />
  );
}

function TraceLine({
  className,
  status,
  ...props
}: React.ComponentProps<"span"> & { status?: "running" | "error" | "pending" }) {
  return (
    <span
      data-slot="trace-line"
      data-status={status}
      className={cn(
        "flex w-fit max-w-full min-w-0 items-center gap-2 text-muted-foreground data-[status=error]:text-destructive data-[status=pending]:opacity-60",
        className,
      )}
      {...props}
    />
  );
}

function TraceIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="trace-icon"
      aria-hidden="true"
      className={cn(
        "flex size-4 shrink-0 items-center justify-center [&_svg:not([class*=size-])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function TraceTitle({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-title" className={cn("min-w-0 truncate", className)} {...props} />;
}

function TraceDescription({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="trace-description" className={cn("shrink-0", className)} {...props} />;
}

const seen = new WeakSet<Element>();

function TraceCollapsible({
  className,
  defaultOpen,
  open = defaultOpen,
  onOpenChange,
  disabled,
  ...props
}: React.ComponentProps<"details"> & {
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
}) {
  if (disabled)
    return (
      <div
        data-slot="trace-collapsible"
        data-disabled=""
        className={cn(
          "flex w-full min-w-0 flex-col",
          !open && "[&>[data-slot=trace-collapsible-content]]:hidden",
          className,
        )}
        {...(props as React.ComponentProps<"div">)}
      />
    );
  function toggled({ target, currentTarget: details }: React.ToggleEvent<HTMLDetailsElement>) {
    if (target !== details) return;
    // The browser also says so when it's added open.
    const added = open && details.open && !seen.has(details);
    seen.add(details);
    if (!added) onOpenChange?.(details.open);
  }
  return (
    <details
      open={open}
      data-slot="trace-collapsible"
      className={cn("flex w-full min-w-0 flex-col", className)}
      {...merge(onOpenChange && { onToggle: toggled }, props)}
    />
  );
}

function TraceCollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<"summary">) {
  return (
    <summary
      data-slot="trace-collapsible-trigger"
      className={cn(
        "flex w-fit max-w-full min-w-0 items-center gap-1 text-muted-foreground has-[[data-status=error]]:text-destructive [&::-webkit-details-marker]:hidden [details[open]>&>:last-child]:rotate-90",
        className,
      )}
      {...props}
    >
      {children}
      <TraceIcon>
        <ChevronRightIcon />
      </TraceIcon>
    </summary>
  );
}

// What's closed stays in the page.
function TraceCollapsibleContent({
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { keepMounted?: boolean }) {
  return (
    <div
      data-slot="trace-collapsible-content"
      className="ms-2 mt-2 mb-1 min-w-0 ps-4"
      {...omit(props, "keepMounted")}
    >
      <div
        data-slot="trace-collapsible-content-inner"
        className={cn("min-w-0 wrap-break-word", className)}
      >
        {children}
      </div>
    </div>
  );
}

export {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
};
