import type * as React from "react";

type Handler = (event: { defaultPrevented: boolean }) => void;

/** Adds a site's props to ours. Its handlers run before ours, and can prevent them. */
export function merge<Props extends object>(
  ours: (Partial<NoInfer<Props>> & { [data: `data-${string}`]: unknown }) | false | undefined,
  theirs: Props,
) {
  const all: Record<string, unknown> = { ...ours, ...theirs };
  for (const [name, our] of Object.entries(ours || {})) {
    const their = theirs[name as keyof Props] as unknown;
    if (their === undefined) all[name] = our;
    else if (name === "style") all[name] = { ...(our as object), ...(their as object) };
    else if (name === "className") all[name] = `${our as string} ${their as string}`;
    else if (/^on[A-Z]/.test(name))
      all[name] = (event: Parameters<Handler>[0]) => {
        (their as Handler)(event);
        if (!event.defaultPrevented) (our as Handler | undefined)?.(event);
      };
  }
  return all as Props;
}

/**
 * Runs a site's handler before ours, and says whether ours may run. For handlers of ours that
 * use a ref, which go on the element after `merge`: React's lint takes those in it as run while
 * rendering.
 */
export function first<Event extends { defaultPrevented: boolean }>(
  theirs: ((event: Event) => void) | undefined,
  event: Event,
) {
  theirs?.(event);
  return !event.defaultPrevented;
}

/** Sets a ref, either kind. */
export function setRef<Element>(ref: React.Ref<Element> | undefined, element: Element | null) {
  if (typeof ref === "function") return ref(element);
  if (ref) ref.current = element;
}

/** Props without the named ones, which a part takes, as shadcn's does, but has no use for. */
export function omit<Props extends object, Name extends keyof Props>(
  props: Props,
  ...names: Name[]
) {
  const rest = { ...props };
  for (const name of names) delete rest[name];
  return rest as Omit<Props, Name>;
}
