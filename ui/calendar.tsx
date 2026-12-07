import {
  CalendarDay,
  CalendarPicker,
  type CalendarDayProps,
  type CalendarProps,
} from "./calendar-client";
import { buttonVariants, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";

function dayClass(className?: string) {
  return cn(
    buttonVariants({ variant: "ghost", size: "icon" }),
    "size-full min-h-(--cell-size) min-w-(--cell-size) flex-col gap-0 border-0 leading-none text-inherit data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground [&>span]:text-xs",
    className,
  );
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  ...props
}: CalendarProps & {
  buttonVariant?: ButtonVariants["variant"];
}) {
  const arrow = cn(buttonVariants({ variant: buttonVariant, size: "icon-sm" }));
  return (
    <CalendarPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      captionLayout={captionLayout}
      className={cn("w-fit p-2 [--cell-size:--spacing(8)]", className)}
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
      day={dayClass()}
      {...props}
    />
  );
}

function CalendarDayButton({ className, ...props }: CalendarDayProps) {
  return <CalendarDay className={dayClass(className)} {...props} />;
}

export { Calendar, CalendarDayButton };
