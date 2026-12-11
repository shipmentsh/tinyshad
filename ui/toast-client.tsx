"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { CircleCheckIcon, InfoIcon, LoaderIcon, OctagonXIcon, TriangleAlertIcon } from "./icons";
import { useTopModal } from "./layer";
import { merge } from "./lib/merge";
import { leave } from "./lib/motion";
import { useLatest, useRefs } from "./lib/shared";

export const hydrate = "idle";

type ToastObject = {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  type?: string;
  timeout?: number;
  priority?: "low" | "high";
  actionProps?: React.ComponentProps<"button">;
  onClose?: () => void;
  onRemove?: () => void;
  data?: unknown;
  /** Closing, until its animation is over. */
  ending?: boolean;
};

type ToastOptions = Omit<ToastObject, "id" | "ending"> & { id?: string };

type Outcome<Value> = string | ToastOptions | ((value: Value) => string | ToastOptions);

function createToastManager() {
  let toasts: ToastObject[] = [];
  let count = 0;
  const watchers = new Set<() => void>();
  function set(next: ToastObject[]) {
    toasts = next;
    watchers.forEach((changed) => changed());
  }
  function as<Value>(outcome: Outcome<Value>, value?: Value) {
    const options = typeof outcome === "function" ? outcome(value as Value) : outcome;
    return typeof options === "string" ? { description: options } : options;
  }
  const manager = {
    list: () => toasts,
    /** Those that came in, so they don't again when they move to a dialog. */
    entered: new Set<string>(),
    subscribe: (changed: () => void) => {
      watchers.add(changed);
      return () => {
        watchers.delete(changed);
      };
    },
    add: (options: ToastOptions) => {
      const id = options.id ?? `toast-${++count}`;
      set([{ ...options, id }, ...toasts.filter((one) => one.id !== id)]);
      return id;
    },
    update: (id: string, options: Partial<ToastOptions>) => {
      set(toasts.map((one) => (one.id === id ? { ...one, ...options } : one)));
    },
    /** Closes one, or all of them. */
    close: (id?: string) => {
      const closing = toasts.filter((one) => !one.ending && (id === undefined || one.id === id));
      set(toasts.map((one) => (closing.includes(one) ? { ...one, ending: true } : one)));
      closing.forEach((one) => one.onClose?.());
    },
    remove: (id: string) => {
      const gone = toasts.find((one) => one.id === id);
      set(toasts.filter((one) => one !== gone));
      manager.entered.delete(id);
      gone?.onRemove?.();
    },
    promise: <Value,>(
      promise: Promise<Value>,
      outcomes: { loading: Outcome<void>; success: Outcome<Value>; error: Outcome<unknown> },
    ) => {
      const id = manager.add({ type: "loading", ...as(outcomes.loading) });
      promise.then(
        (value) => manager.update(id, { type: "success", ...as(outcomes.success, value) }),
        (error) => manager.update(id, { type: "error", ...as(outcomes.error, error) }),
      );
      return promise;
    },
  };
  return manager;
}

type ToastManager = ReturnType<typeof createToastManager>;

const toast = createToastManager();

const ToasterContext = React.createContext({
  manager: toast,
  limit: 3,
  timeout: 5000,
  paused: false,
  setPaused: (_paused: boolean) => {},
});

const ToastContext = React.createContext<ToastObject | undefined>(undefined);

function useToastManager() {
  const { manager } = React.useContext(ToasterContext);
  const toasts = React.useSyncExternalStore(manager.subscribe, manager.list, manager.list);
  const { add, close, update, promise } = manager;
  return { toasts, add, close, update, promise };
}

function ToastProvider({
  toastManager = toast,
  limit = 3,
  timeout = 5000,
  children,
}: {
  toastManager?: ToastManager;
  limit?: number;
  timeout?: number;
  children?: React.ReactNode;
}) {
  const [paused, setPaused] = React.useState(false);
  return (
    <ToasterContext.Provider value={{ manager: toastManager, limit, timeout, paused, setPaused }}>
      {children}
    </ToasterContext.Provider>
  );
}

const never = () => () => {};

/** Puts the toasts in the dialog that has the page, so they're above it and can be used. */
function ToastPortal({ children }: { children?: React.ReactNode }) {
  const top = useTopModal();
  const here = React.useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  return here && createPortal(children, top ?? document.body);
}

/** The toasts' place, which stops their time while someone hovers or is in it. F6 goes there. */
function ToastViewport({ ref: theirs, ...props }: React.ComponentProps<"section">) {
  const { setPaused } = React.useContext(ToasterContext);
  const ref = React.useRef<HTMLElement>(null);
  const hovered = React.useRef(false);
  React.useEffect(() => {
    function press(event: KeyboardEvent) {
      if (event.key === "F6") ref.current?.focus();
    }
    addEventListener("keydown", press);
    return () => removeEventListener("keydown", press);
  }, []);
  function hover(over: boolean) {
    hovered.current = over;
    setPaused(over || ref.current!.contains(document.activeElement));
  }
  function blurred({ currentTarget, relatedTarget }: React.FocusEvent) {
    if (!currentTarget.contains(relatedTarget)) setPaused(hovered.current);
  }
  React.useLayoutEffect(() => ref.current!.showPopover(), []);
  return (
    <section
      ref={useRefs(ref, theirs)}
      popover="manual"
      tabIndex={-1}
      aria-live="polite"
      aria-atomic={false}
      aria-relevant="additions text"
      aria-label="Notifications"
      {...merge(
        {
          onPointerEnter: () => hover(true),
          onPointerLeave: () => hover(false),
          onFocus: () => setPaused(true),
          onBlur: blurred,
        },
        props,
      )}
    />
  );
}

/** Its parts, for each toast. */
function ToastList({ children }: { children?: React.ReactNode }) {
  const { toasts } = useToastManager();
  const { limit } = React.useContext(ToasterContext);
  const shown = toasts.filter((one) => !one.ending);
  return toasts.map((item) => (
    <ToastContext.Provider
      key={item.id}
      value={{ ...item, limited: !item.ending && shown.indexOf(item) >= limit } as ToastObject}
    >
      {children}
    </ToastContext.Provider>
  ));
}

function useToast() {
  const item = React.useContext(ToastContext);
  if (!item) throw new Error("A toast's parts must be within a <Toast />.");
  return item as ToastObject & { limited?: boolean };
}

const SWIPE = 40;

/** Closes when its time is up or someone swipes it right or down. */
function ToastRoot({
  toast: given,
  ...props
}: React.ComponentProps<"div"> & { toast?: ToastObject }) {
  const around = React.useContext(ToastContext);
  const item = given ?? around;
  if (!item) throw new Error("A <Toast /> needs a toast.");
  return (
    <ToastContext.Provider value={item}>
      <ToastBox {...props} />
    </ToastContext.Provider>
  );
}

function ToastBox({ ref: theirs, style, ...props }: React.ComponentProps<"div">) {
  const item = useToast();
  const { manager, timeout: fallback, paused } = React.useContext(ToasterContext);
  const ref = React.useRef<HTMLDivElement>(null);
  const [moved, setMoved] = React.useState<{ x: number; y: number }>();
  const from = React.useRef({ x: 0, y: 0 });
  const timeout = item.type === "loading" ? 0 : (item.timeout ?? fallback);
  const left = React.useRef(timeout);
  const close = useLatest(() => manager.close(item.id));
  const [starting, setStarting] = React.useState(!manager.entered.has(item.id));
  // The browser has to have drawn it as it starts.
  React.useEffect(() => {
    manager.entered.add(item.id);
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setStarting(false));
    });
    return () => cancelAnimationFrame(frame);
  }, [manager, item.id]);
  React.useEffect(() => {
    left.current = timeout;
  }, [timeout]);
  React.useEffect(() => {
    if (paused || item.ending || !timeout) return;
    const started = Date.now();
    const timer = setTimeout(close, left.current);
    return () => {
      clearTimeout(timer);
      left.current -= Date.now() - started;
    };
  }, [paused, item.ending, timeout, close]);
  React.useEffect(() => {
    if (item.ending) void leave(ref.current!).then(() => manager.remove(item.id));
  }, [item.ending, item.id, manager]);
  function press(event: React.PointerEvent) {
    if (event.button || (event.target as Element).closest("button,a,input,textarea")) return;
    from.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    setMoved({ x: 0, y: 0 });
  }
  function drag(event: React.PointerEvent) {
    if (!moved) return;
    const x = Math.max(0, event.clientX - from.current.x);
    const y = Math.max(0, event.clientY - from.current.y);
    setMoved({ x, y });
  }
  function drop() {
    if (moved && Math.max(moved.x, moved.y) > SWIPE) close();
    setMoved(undefined);
  }
  function key(event: React.KeyboardEvent) {
    if (event.key === "Escape" && event.target === event.currentTarget) close();
  }
  const high = item.priority === "high";
  return (
    <div
      ref={useRefs(ref, theirs)}
      role={high ? "alert" : "dialog"}
      aria-modal={high ? undefined : false}
      aria-labelledby={item.title ? `${item.id}-title` : undefined}
      aria-describedby={item.description ? `${item.id}-description` : undefined}
      tabIndex={0}
      inert={item.limited}
      data-type={item.type}
      data-open={item.ending ? undefined : ""}
      data-closed={item.ending ? "" : undefined}
      data-starting-style={starting ? "" : undefined}
      data-limited={item.limited ? "" : undefined}
      data-swiping={moved ? "" : undefined}
      style={
        {
          "--toast-swipe-movement-x": `${moved?.x ?? 0}px`,
          "--toast-swipe-movement-y": `${moved?.y ?? 0}px`,
          ...style,
        } as React.CSSProperties
      }
      {...merge(
        {
          onPointerDown: press,
          onPointerMove: drag,
          onPointerUp: drop,
          onPointerCancel: drop,
          onKeyDown: key,
        },
        props,
      )}
    />
  );
}

const icons = {
  success: <CircleCheckIcon aria-hidden size={16} />,
  info: <InfoIcon aria-hidden size={16} />,
  warning: <TriangleAlertIcon aria-hidden size={16} />,
  error: <OctagonXIcon aria-hidden size={16} />,
  loading: <LoaderIcon aria-hidden size={16} className="animate-spin" />,
};

function ToastIcon() {
  return icons[useToast().type as keyof typeof icons] ?? null;
}

function ToastTitlePart(props: React.ComponentProps<"h2">) {
  const { id, title } = useToast();
  return title ? (
    <h2 id={`${id}-title`} {...props}>
      {props.children ?? title}
    </h2>
  ) : null;
}

function ToastDescriptionPart(props: React.ComponentProps<"p">) {
  const { id, description } = useToast();
  if (!description && !props.children) return null;
  return (
    <p id={`${id}-description`} {...props}>
      {props.children ?? description}
    </p>
  );
}

function ToastActionPart(props: React.ComponentProps<"button">) {
  const { actionProps } = useToast();
  if (!actionProps && !props.children) return null;
  return <button type="button" {...actionProps} {...props} />;
}

function ToastClosePart(props: React.ComponentProps<"button">) {
  const { id } = useToast();
  const { manager } = React.useContext(ToasterContext);
  return <button type="button" {...merge({ onClick: () => manager.close(id) }, props)} />;
}

export {
  ToastActionPart,
  ToastClosePart,
  ToastDescriptionPart,
  ToastIcon,
  ToastList,
  ToastPortal,
  ToastProvider,
  ToastRoot,
  ToastTitlePart,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
  type ToastManager,
  type ToastObject,
  type ToastOptions,
};
