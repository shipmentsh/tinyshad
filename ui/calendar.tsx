"use client";

import * as React from "react";
import { DayPicker, type DayButton, type Locale } from "react-day-picker";

import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from "./icons";
import { buttonVariants, trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";

export const start = "use";

const chevrons = {
  left: ChevronLeftIcon,
  right: ChevronRightIcon,
  up: ChevronUpIcon,
  down: ChevronDownIcon,
};

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: ButtonVariants["variant"];
}) {
  const arrow = cn(buttonVariants({ variant: buttonVariant, size: "icon-sm" }));
  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      locale={locale}
      className={cn("w-fit p-2 [--cell-size:--spacing(8)]", className)}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        months: "relative flex flex-col gap-4 md:flex-row",
        month: "flex w-full flex-col gap-4",
        nav: "absolute inset-x-0 top-0 flex justify-between",
        button_previous: arrow,
        button_next: arrow,
        month_caption: "flex h-8 items-center justify-center px-8",
        dropdowns: "flex items-center gap-2",
        dropdown_root: "relative",
        dropdown: "absolute inset-0 bg-popover opacity-0",
        caption_label: cn(
          "select-none",
          captionLayout !== "label" && "flex items-center gap-1 [&>svg]:size-4",
        ),
        weekdays: "flex",
        weekday: "flex-1 font-normal text-muted-foreground select-none",
        week: "mt-1 flex w-full",
        week_number_header: "w-(--cell-size)",
        week_number: "flex size-(--cell-size) items-center justify-center text-muted-foreground",
        day: "aspect-square flex-1 p-0 text-center select-none",
        range_start: "bg-muted",
        range_middle: "bg-muted",
        range_end: "bg-muted",
        today: "underline",
        outside: "text-muted-foreground",
        disabled: "opacity-50",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ className, orientation = "down" }) => {
          const Chevron = chevrons[orientation];
          return (
            <Chevron
              className={cn("size-4", orientation !== "down" && "rtl:rotate-180", className)}
            />
          );
        },
        DayButton: (props) => <CalendarDayButton locale={locale} {...props} />,
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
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
      {...trigger({
        variant: "ghost",
        size: "icon",
        className: cn(
          "size-full min-h-(--cell-size) min-w-(--cell-size) flex-col gap-0 border-0 leading-none text-inherit data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground [&>span]:text-xs",
          className,
        ),
        ...props,
      })}
    />
  );
}

export { Calendar, CalendarDayButton };
