import type * as React from "react";

import { cn } from "./lib/cn";

function Progress({
  className,
  style,
  children,
  value,
  min = 0,
  max = 100,
  ...props
}: Omit<React.ComponentProps<"progress">, "value"> & {
  value: number | null;
  min?: number;
  max?: number;
}) {
  const percent = value === null ? 0 : Math.round(((value - min) / (max - min)) * 100);
  return (
    <label
      data-slot="progress"
      data-indeterminate={value === null ? "" : undefined}
      data-complete={value === max ? "" : undefined}
      style={{ "--progress": percent, ...style } as React.CSSProperties}
      className={cn("group/progress relative flex flex-wrap justify-between gap-2", className)}
    >
      {children}
      <progress
        value={value === null ? undefined : value - min}
        max={max - min}
        className="sr-only"
        {...props}
      />
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </label>
  );
}

function ProgressTrack({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="progress-track"
      className={cn("h-2 w-full overflow-hidden rounded-lg bg-muted", className)}
      {...props}
    />
  );
}

function ProgressIndicator({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="progress-indicator"
      className={cn("block h-full w-[calc(var(--progress)*1%)] bg-primary", className)}
      {...props}
    />
  );
}

function ProgressLabel(props: React.ComponentProps<"span">) {
  return <span data-slot="progress-label" {...props} />;
}

function ProgressValue({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="progress-value"
      className={cn(
        !children &&
          "[counter-reset:progress_var(--progress)] group-not-data-indeterminate/progress:before:content-[counter(progress)_'%']",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue };
