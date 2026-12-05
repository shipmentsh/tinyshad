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
