"use client";

import * as React from "react";

import { setRef } from "./merge";

/** Props of a part on a library, which take no `render`. */
export type PartProps<Part extends React.ElementType> = Omit<
  React.ComponentProps<Part>,
  "className" | "render"
> & { className?: string };

/** Tells the part around this one its id, so that others can point to it. */
export function useMark(mark: (id: string | undefined) => void, id: string | undefined) {
  React.useEffect(() => {
    if (!id) return;
    mark(id);
    return () => mark(undefined);
  }, [mark, id]);
}

/** Sets our ref and a site's. */
export function useRefs<Element>(
  ours: React.RefObject<Element | null>,
  theirs: React.Ref<Element> | undefined,
) {
  return React.useCallback(
    (element: Element | null) => {
      setRef(ours, element);
      return setRef(theirs, element);
    },
    [ours, theirs],
  );
}

/** A function that always runs the newest one, so an effect can keep its listener. */
export function useLatest<Args extends unknown[]>(run: (...args: Args) => void) {
  const latest = React.useRef(run);
  React.useLayoutEffect(() => {
    latest.current = run;
  });
  return React.useCallback((...args: Args) => latest.current(...args), []);
}

/** A value kept outside React: `first`, as on the server, then what `read` gives, again each time `watch` says it changed. */
export function useWatched<Value>(
  watch: (changed: () => void) => () => void,
  read: () => Value,
  first: Value,
) {
  const [value, setValue] = React.useState(first);
  React.useEffect(() => {
    const changed = () => setValue(read);
    changed();
    return watch(changed);
  }, [watch, read]);
  return value;
}

const never = () => () => {};
const yes = () => true;

/** False on the server and as the page starts, then true. */
export const useHydrated = () => useWatched(never, yes, false);

/** An id that can also be a CSS name. */
export function useName() {
  return React.useId().replace(/\W/g, "_");
}

/** A value that's given, or kept here. */
export function useValue<Value>(
  given: Value | undefined,
  first: Value,
  changed?: (value: Value) => void,
) {
  const [own, setOwn] = React.useState(first);
  function change(value: Value) {
    setOwn(value);
    changed?.(value);
  }
  return [given === undefined ? own : given, change] as const;
}

/** Safari doesn't focus a button that's pressed, and what it opens gives the focus back to it. */
export function focus(event: React.SyntheticEvent<HTMLElement>) {
  event.currentTarget.focus();
}

/** A handler for an element's own events, since React also tells the elements around it. */
export function its<Event extends React.SyntheticEvent>(handler: (event: Event) => void) {
  return (event: Event) => {
    if (event.target === event.currentTarget) handler(event);
  };
}

/** Whether an event is for something in a part that has its own use for it, or a portal's. */
export function taken({ target, currentTarget }: React.SyntheticEvent, by: string) {
  const own = (target as Element).closest(by);
  if (!currentTarget.contains(target as Node)) return true;
  return !!own && own !== currentTarget && currentTarget.contains(own);
}

/** With these, a key is the browser's. */
export function modified(event: React.KeyboardEvent) {
  return event.altKey || event.ctrlKey || event.metaKey;
}

/** Leaves one of some elements in the tab order. The arrow keys go to the others. */
export function tabStop(
  list: HTMLElement,
  items: string,
  choose: (all: HTMLElement[]) => HTMLElement | undefined,
) {
  const all = [...list.querySelectorAll<HTMLElement>(items)];
  const stop = choose(all) ?? all[0];
  for (const one of all) one.tabIndex = one === stop ? 0 : -1;
}

/** Moves the focus with the arrow keys, Home and End. */
export function rove(
  event: React.KeyboardEvent<HTMLElement>,
  items: string,
  { orientation = "horizontal", loop = true }: { orientation?: string; loop?: boolean } = {},
) {
  const all = [...event.currentTarget.querySelectorAll<HTMLElement>(items)];
  const at = all.indexOf(event.target as HTMLElement);
  if (at < 0 || modified(event)) return;
  const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
  const along = rtl ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
  const [back, forward] = orientation === "vertical" ? ["ArrowUp", "ArrowDown"] : along;
  const to = { [back!]: at - 1, [forward!]: at + 1, Home: 0, End: all.length - 1 }[event.key];
  if (to === undefined) return;
  event.preventDefault();
  (loop ? all.at(to % all.length) : all[to])?.focus();
}
