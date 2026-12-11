"use client";

import * as React from "react";
import { DayPicker, type DayButton, type Locale } from "react-day-picker";

import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from "./icons";

export const hydrate = "use";

const chevrons = {
  left: ChevronLeftIcon,
  right: ChevronRightIcon,
  up: ChevronUpIcon,
  down: ChevronDownIcon,
};

function joined(base: string, className?: string) {
  return className ? `${base} ${className}` : base;
}

type CalendarProps = React.ComponentProps<typeof DayPicker>;

function CalendarPicker({
  locale,
  formatters,
  components,
  day,
  ...props
}: CalendarProps & { day: string }) {
  return (
    <DayPicker
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      components={{
        Chevron: ({ className, orientation = "down" }) => {
          const Chevron = chevrons[orientation];
          return (
            <Chevron
              className={joined(
                orientation === "down" ? "size-4" : "size-4 rtl:rotate-180",
                className,
              )}
            />
          );
        },
        DayButton: ({ className, ...props }) => (
          <CalendarDay locale={locale} className={joined(day, className)} {...props} />
        ),
        ...components,
      }}
      {...props}
    />
  );
}

type CalendarDayProps = React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> };

function CalendarDay({ day, modifiers, locale, className, ...props }: CalendarDayProps) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const { focused, selected, range_start, range_middle, range_end } = modifiers;
  React.useEffect(() => {
    if (focused) ref.current?.focus();
  }, [focused]);
  return (
    <button
      type="button"
      ref={ref}
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={selected && !range_start && !range_middle && !range_end}
      data-range-start={range_start}
      data-range-end={range_end}
      data-range-middle={range_middle}
      data-variant="ghost"
      data-size="icon"
      {...props}
      className={className}
    />
  );
}

export { CalendarDay, CalendarPicker, type CalendarDayProps, type CalendarProps };
