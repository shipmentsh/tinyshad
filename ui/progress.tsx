import * as React from "react";

import { cn } from "./lib/cn";

function Progress({
  className,
  style,
  children,
  value,
  min = 0,
  max = 100,
  format,
  locale,
  getAriaValueText,
  ...props
}: Omit<React.ComponentProps<"progress">, "value" | "children"> & {
  value: number | null;
  min?: number;
  max?: number;
  format?: Intl.NumberFormatOptions;
  locale?: Intl.LocalesArgument;
  getAriaValueText?: (formatted: string | null, value: number | null) => string;
  children?: React.ReactNode;
}) {
  const at = value === null ? null : Math.min(Math.max(value, min), max);
  const share = at === null ? 0 : max > min ? (at - min) / (max - min) : 1;
  const formatted =
    value === null
      ? null
      : format
        ? new Intl.NumberFormat(locale, format).format(value)
        : new Intl.NumberFormat(locale, { style: "percent" }).format(share);
  const text = getAriaValueText
    ? getAriaValueText(formatted, value)
    : (formatted ?? "indeterminate progress");
  return (
    <label
      data-slot="progress"
      data-indeterminate={value === null ? "" : undefined}
      data-progressing={at !== null && at < max ? "" : undefined}
      data-complete={at === max ? "" : undefined}
      style={
        {
          "--progress": Math.round(share * 100),
          "--progress-value": JSON.stringify(formatted ?? ""),
          ...style,
        } as React.CSSProperties
      }
      className={cn("group/progress relative flex flex-wrap justify-between gap-2", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child) && child.type === ProgressValue
          ? React.cloneElement(child as React.ReactElement<ValueProps>, { formatted, value })
          : child,
      )}
      <progress
        value={at === null ? undefined : at - min}
        max={max - min}
        aria-valuetext={text}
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

type ValueProps = Omit<React.ComponentProps<"span">, "children"> & {
  children?:
    | React.ReactNode
    | ((formatted: string | null, value: number | null) => React.ReactNode);
  formatted?: string | null;
  value?: number | null;
};

/** Shows the value as Progress formats it, or what `children` makes of it. */
function ProgressValue({ className, children, formatted, value, ...props }: ValueProps) {
  return (
    <span
      aria-hidden
      data-slot="progress-value"
      className={cn(
        children === undefined &&
          "group-not-data-indeterminate/progress:before:content-(--progress-value)",
        className,
      )}
      {...props}
    >
      {typeof children === "function" ? children(formatted ?? null, value ?? null) : children}
    </span>
  );
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue };
