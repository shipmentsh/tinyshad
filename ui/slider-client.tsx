"use client";

import * as React from "react";

import { modified, useValue } from "./lib/shared";

export const hydrate = "visible";

type SliderProps<Value extends number | readonly number[]> = Omit<
  React.ComponentProps<"div">,
  "defaultValue"
> & {
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value extends number ? number : Value) => void;
  onValueCommitted?: (value: Value extends number ? number : Value) => void;
  min?: number;
  max?: number;
  step?: number;
  largeStep?: number;
  minStepsBetweenValues?: number;
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  name?: string;
  form?: string;
  format?: Intl.NumberFormatOptions;
  locale?: Intl.LocalesArgument;
};

function SliderRoot<Value extends number | readonly number[]>({
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  min = 0,
  max = 100,
  step = 1,
  largeStep = 10,
  minStepsBetweenValues = 0,
  orientation = "horizontal",
  disabled,
  name,
  form,
  format,
  locale,
  id,
  "aria-label": label,
  "aria-labelledby": labelledby,
  ...props
}: SliderProps<Value>) {
  const own = React.useId();
  const control = React.useRef<HTMLDivElement>(null);
  const dragged = React.useRef(-1);
  const inputs = React.useRef<(HTMLInputElement | null)[]>([]);
  const [current, setCurrent] = useValue<number | readonly number[]>(
    value,
    defaultValue ?? min,
    onValueChange as never,
  );
  const values = typeof current === "number" ? [current] : current;
  // Until this runs, the browser's own range moves the thumbs.
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => setReady(true), []);
  const latest = React.useRef(values);
  const committed = React.useRef(values);
  React.useEffect(() => {
    latest.current = values;
  });
  const down = orientation === "vertical";
  const at = (one: number) => (max > min ? (one - min) / (max - min) : 0);
  const formatter = React.useMemo(
    () => format && new Intl.NumberFormat(locale as string, format),
    [locale, format],
  );
  const give = (next: readonly number[]) => (typeof current === "number" ? next[0]! : next);

  /** Moves a thumb, which moves the ones in its way. */
  function move(index: number, to: number) {
    const gap = minStepsBetweenValues * step;
    const decimals = Math.max(...[step, min].map((one) => `${one}`.split(".")[1]?.length ?? 0));
    const stepped = Number((min + Math.round((to - min) / step) * step).toFixed(decimals));
    const next = [...latest.current];
    const room = next.length - 1 - index;
    next[index] = Math.max(min + index * gap, Math.min(max - room * gap, stepped));
    for (let one = index + 1; one < next.length; one++)
      next[one] = Math.max(next[one]!, next[one - 1]! + gap);
    for (let one = index - 1; one >= 0; one--)
      next[one] = Math.min(next[one]!, next[one + 1]! - gap);
    if (next.every((one, place) => one === latest.current[place])) return;
    latest.current = next;
    setCurrent(give(next));
  }
  function commit() {
    if (latest.current.join() === committed.current.join()) return;
    committed.current = latest.current;
    onValueCommitted?.(give(latest.current) as never);
  }

  function pointed({ clientX, clientY }: React.PointerEvent) {
    const list = control.current!;
    const box = list.getBoundingClientRect();
    const thumb = list.querySelector<HTMLElement>("[data-slot=slider-thumb]")!;
    const size = down ? thumb.offsetHeight : thumb.offsetWidth;
    const rtl = getComputedStyle(list).direction === "rtl";
    const along = down
      ? (box.bottom - clientY - size / 2) / (box.height - size)
      : ((rtl ? box.right - clientX : clientX - box.left) - size / 2) / (box.width - size);
    return min + Math.max(0, Math.min(1, along)) * (max - min);
  }
  function press(event: React.PointerEvent) {
    if (disabled || event.button) return;
    const to = pointed(event);
    const far = values.map((one) => Math.abs(one - to));
    let nearest = far.indexOf(Math.min(...far));
    // Of thumbs in one place, the one that can go there.
    while (values[nearest + 1] === values[nearest] && to > values[nearest]!) nearest++;
    dragged.current = nearest;
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
    inputs.current[nearest]?.focus();
    move(nearest, to);
  }
  function drag(event: React.PointerEvent) {
    if (dragged.current >= 0) move(dragged.current, pointed(event));
  }
  function drop() {
    if (dragged.current < 0) return;
    dragged.current = -1;
    commit();
  }
  function key(event: React.KeyboardEvent, index: number) {
    if (modified(event)) return;
    const right = getComputedStyle(control.current!).direction === "rtl" ? -1 : 1;
    const arrows = { ArrowUp: 1, ArrowDown: -1, ArrowRight: right, ArrowLeft: -right };
    const keys = { PageUp: 1, PageDown: -1, ...(event.shiftKey && arrows) };
    const by = keys[event.key as keyof typeof keys];
    if (!by) return;
    event.preventDefault();
    move(index, values[index]! + by * largeStep);
  }
  return (
    <div
      {...(values.length > 1 && {
        role: "group",
        id,
        "aria-label": label,
        "aria-labelledby": labelledby,
      })}
      data-orientation={orientation}
      data-disabled={disabled ? "" : undefined}
      data-static={ready ? undefined : ""}
      {...props}
    >
      <div
        ref={control}
        onPointerDown={press}
        onPointerMove={drag}
        onPointerUp={drop}
        onPointerCancel={drop}
        className="relative flex touch-none items-center select-none group-data-[orientation=horizontal]/slider:h-4 group-data-[orientation=vertical]/slider:h-full group-data-[orientation=vertical]/slider:min-h-40 group-data-[orientation=vertical]/slider:w-4 group-data-[orientation=vertical]/slider:flex-col"
      >
        <div
          data-slot="slider-track"
          className="relative grow rounded-lg bg-muted group-data-[orientation=horizontal]/slider:h-1 group-data-[orientation=vertical]/slider:w-1"
        >
          <div
            data-slot="slider-range"
            className="absolute rounded-lg bg-primary group-data-[orientation=horizontal]/slider:inset-y-0 group-data-[orientation=horizontal]/slider:start-(--from) group-data-[orientation=horizontal]/slider:end-(--to) group-data-[orientation=vertical]/slider:inset-x-0 group-data-[orientation=vertical]/slider:top-(--to) group-data-[orientation=vertical]/slider:bottom-(--from)"
            style={
              {
                "--from": values.length > 1 ? `${at(values[0]!) * 100}%` : "0%",
                "--to": `${(1 - at(values.at(-1)!)) * 100}%`,
              } as React.CSSProperties
            }
          />
        </div>
        {values.map((one, index) => (
          <div
            key={index}
            data-slot="slider-thumb"
            className="absolute size-4 rounded-lg border border-primary bg-background has-focus-visible:outline-2 has-focus-visible:outline-ring group-data-[orientation=horizontal]/slider:start-(--at) group-data-[orientation=horizontal]/slider:-translate-x-(--at) group-data-[orientation=horizontal]/slider:rtl:translate-x-(--at) group-data-[orientation=vertical]/slider:bottom-(--at) group-data-[orientation=vertical]/slider:translate-y-(--at) group-data-static/slider:inset-0! group-data-static/slider:size-auto! group-data-static/slider:translate-0! group-data-static/slider:border-0! group-data-static/slider:bg-transparent! group-data-static/slider:outline-0!"
            style={{ "--at": `${at(one) * 100}%` } as React.CSSProperties}
          >
            <input
              ref={(input) => {
                inputs.current[index] = input;
              }}
              id={values.length > 1 ? own + index : id}
              type="range"
              min={min}
              max={max}
              step={step}
              value={one}
              name={name}
              form={form}
              disabled={disabled}
              aria-label={values.length > 1 ? `${label ?? ""} ${index + 1}`.trim() : label}
              aria-labelledby={
                values.length > 1 ? labelledby && `${labelledby} ${own}${index}` : labelledby
              }
              aria-orientation={orientation}
              aria-valuetext={formatter && formatter.format(one)}
              onFocus={() => {
                committed.current = values;
              }}
              onChange={(event) => move(index, event.target.valueAsNumber)}
              onKeyDown={(event) => key(event, index)}
              onKeyUp={commit}
              className={`${values.length > 1 ? "group-data-static/slider:pointer-events-none" : "group-data-static/slider:pointer-events-auto"} pointer-events-none absolute inset-0 m-0 size-full appearance-none bg-transparent opacity-0 group-data-static/slider:opacity-100 group-data-[orientation=vertical]/slider:[direction:rtl] group-data-[orientation=vertical]/slider:[writing-mode:vertical-lr] [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:box-border [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-lg [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-background [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-lg [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-background [&:focus-visible::-moz-range-thumb]:outline-2 [&:focus-visible::-moz-range-thumb]:outline-ring [&:focus-visible::-webkit-slider-thumb]:outline-2 [&:focus-visible::-webkit-slider-thumb]:outline-ring`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export { SliderRoot, type SliderProps };
