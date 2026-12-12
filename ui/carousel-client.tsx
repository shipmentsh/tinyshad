"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { modified, taken, useLatest, useRefs } from "./lib/shared";

export const hydrate = "visible";

/** What has its own use for the arrows and the mouse. */
const BUSY = "input, select, textarea, [contenteditable], audio, video, dialog, [popover]";

type CarouselEvent = "select" | "scroll" | "reInit";

interface CarouselApi {
  scrollSnapList: () => number[];
  selectedScrollSnap: () => number;
  scrollTo: (index: number) => void;
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: () => boolean;
  canScrollNext: () => boolean;
  rootNode: () => HTMLDivElement;
  containerNode: () => HTMLDivElement;
  plugins: () => Record<string, CarouselPlugin>;
  slideNodes: () => HTMLElement[];
  on: (event: CarouselEvent, listener: (api: CarouselApi) => void) => CarouselApi;
  off: (event: CarouselEvent, listener: (api: CarouselApi) => void) => CarouselApi;
}

/** A plugin, as Embla's: `init` gets the api when the carousel starts, `destroy` when it stops. */
interface CarouselPlugin {
  name: string;
  init: (api: CarouselApi) => void;
  destroy: () => void;
}

type Api = CarouselApi & {
  moved: () => void;
  emit: (event: CarouselEvent) => void;
  use: (plugins: CarouselPlugin[]) => void;
};

/** Where a list can stop, as Embla's api says it. */
/** The API, and the refs of the carousel and its list, which it reads. */
function createApi(down: boolean, align: string, loop: boolean) {
  const root: React.RefObject<HTMLDivElement | null> = { current: null };
  const ref: React.RefObject<HTMLDivElement | null> = { current: null };
  const listeners = new Map<CarouselEvent, Set<(api: CarouselApi) => void>>();
  const slides = () => [...ref.current!.children] as HTMLElement[];
  let goal: number | undefined;
  let timer = 0;
  let used: Record<string, CarouselPlugin> = {};
  /** Until it has stopped, the next one is counted from where it's going. */
  function moved() {
    clearTimeout(timer);
    timer = window.setTimeout(() => (goal = undefined), 150);
  }
  const view = () => {
    const list = ref.current!;
    const rtl = getComputedStyle(list).direction === "rtl";
    const size = down ? list.clientHeight : list.clientWidth;
    const room = (down ? list.scrollHeight : list.scrollWidth) - size;
    return { list, size, room, rtl, at: Math.abs(down ? list.scrollTop : list.scrollLeft) };
  };
  function scrollSnapList() {
    const { size, room, rtl } = view();
    const boxes = slides().map((child) => child.getBoundingClientRect());
    const first = boxes[0];
    const stops = boxes.map((box) => {
      const start = down
        ? box.top - first!.top
        : rtl
          ? first!.right - box.right
          : box.left - first!.left;
      const free = size - (down ? box.height : box.width);
      const before = { start: 0, center: free / 2, end: free }[align] ?? 0;
      // Within a pixel of the end, as widths have fractions, it's the end.
      return Math.round(Math.max(0, start - before >= room - 1 ? room : start - before));
    });
    return [...new Set(stops)];
  }
  function selectedScrollSnap() {
    const { at } = view();
    const far = scrollSnapList().map((stop) => Math.abs(stop - at));
    return far.indexOf(Math.min(...far));
  }
  function scrollTo(index: number) {
    const { list, rtl } = view();
    const stops = scrollSnapList();
    // Past an end, a loop goes round to the other.
    const stop = stops[loop ? (index + stops.length) % stops.length : index];
    if (stop === undefined) return;
    goal = stops.indexOf(stop);
    moved();
    const to = down ? { top: stop } : { left: rtl ? -stop : stop };
    list.scrollTo({ ...to, behavior: "smooth" });
  }
  const api: Api = {
    scrollSnapList,
    selectedScrollSnap,
    scrollTo,
    moved,
    scrollPrev: () => scrollTo((goal ?? selectedScrollSnap()) - 1),
    scrollNext: () => scrollTo((goal ?? selectedScrollSnap()) + 1),
    canScrollPrev: () => (loop && view().room > 1) || view().at > 1,
    canScrollNext: () => (loop && view().room > 1) || view().at < view().room - 1,
    rootNode: () => root.current!,
    containerNode: () => ref.current!,
    plugins: () => used,
    use: (plugins) => {
      for (const plugin of Object.values(used)) plugin.destroy();
      used = Object.fromEntries(plugins.map((plugin) => [plugin.name, plugin]));
      for (const plugin of plugins) plugin.init(api);
    },
    slideNodes: slides,
    on: (event, listener) => {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(listener);
      return api;
    },
    off: (event, listener) => {
      listeners.get(event)?.delete(listener);
      return api;
    },
    emit: (event) => {
      for (const listener of listeners.get(event) ?? []) listener(api);
    },
  };
  return { api, root, list: ref };
}

type CarouselProps = React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
  opts?: { align?: "start" | "center" | "end"; direction?: "ltr" | "rtl"; loop?: boolean };
  plugins?: CarouselPlugin[];
  setApi?: (api: CarouselApi) => void;
};

const CarouselContext = React.createContext<{
  carouselRef: React.RefObject<HTMLDivElement | null>;
  api: Api;
  orientation: "horizontal" | "vertical";
  opts: CarouselProps["opts"];
  canScrollPrev: boolean;
  canScrollNext: boolean;
  scrollPrev: () => void;
  scrollNext: () => void;
  measure: () => void;
} | null>(null);

function useCarousel() {
  const carousel = React.useContext(CarouselContext);
  if (!carousel) throw new Error("useCarousel must be used within a <Carousel />");
  return carousel;
}

function CarouselRoot({
  orientation = "horizontal",
  opts,
  plugins,
  setApi,
  ref: theirs,
  ...props
}: CarouselProps) {
  const align = opts?.align ?? "center";
  const loop = Boolean(opts?.loop);
  const { api, root, list } = React.useMemo(
    () => createApi(orientation === "vertical", align, loop),
    [orientation, align, loop],
  );
  const [at, setAt] = React.useState({ canScrollPrev: false, canScrollNext: true, selected: 0 });
  const snaps = React.useRef(0);
  function measure() {
    const canScrollPrev = api.canScrollPrev();
    const canScrollNext = api.canScrollNext();
    const selected = api.selectedScrollSnap();
    const count = api.scrollSnapList().length;
    if (snaps.current && count !== snaps.current) api.emit("reInit");
    snaps.current = count;
    if (selected !== at.selected) api.emit("select");
    if (
      selected !== at.selected ||
      canScrollPrev !== at.canScrollPrev ||
      canScrollNext !== at.canScrollNext
    )
      setAt({ canScrollPrev, canScrollNext, selected });
  }
  React.useEffect(() => {
    setApi?.(api);
  }, [api, setApi]);
  React.useEffect(() => {
    if (!plugins?.length) return;
    api.use(plugins);
    return () => api.use([]);
  }, [api, plugins]);
  function press(event: React.KeyboardEvent) {
    if (modified(event) || taken(event, BUSY)) return;
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) api.scrollPrev();
    else if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) api.scrollNext();
    else return;
    event.preventDefault();
  }
  const { scrollPrev, scrollNext } = api;
  return (
    <CarouselContext.Provider
      value={{ carouselRef: list, api, orientation, opts, ...at, scrollPrev, scrollNext, measure }}
    >
      <div
        ref={useRefs(root, theirs)}
        role="region"
        aria-roledescription="carousel"
        dir={opts?.direction}
        data-orientation={orientation}
        data-align={align}
        {...merge({ onKeyDownCapture: press }, props)}
      />
    </CarouselContext.Provider>
  );
}

/** The row of slides, which scrolls and has `className`, in a view, as in shadcn. */
/** Classes for each orientation, which the server part works out, so `cn` stays off the page. */
type Classes = { classes: Record<"horizontal" | "vertical", string> };

function CarouselList({
  ref: theirs,
  classes,
  children,
  onScroll,
  ...props
}: React.ComponentProps<"div"> & Classes) {
  const { carouselRef, api, orientation, canScrollPrev, canScrollNext, measure } = useCarousel();
  const resized = useLatest(measure);
  React.useEffect(() => {
    const observer = new ResizeObserver(resized);
    observer.observe(carouselRef.current!);
    return () => observer.disconnect();
  }, [carouselRef, resized]);
  function scrolled() {
    api.moved();
    api.emit("scroll");
    measure();
  }
  function drag(event: React.MouseEvent<HTMLDivElement>) {
    const list = event.currentTarget;
    const still = !canScrollPrev && !canScrollNext;
    if (still || event.button || taken(event, BUSY)) return;
    // Selecting text, and dragging links and images.
    event.preventDefault();
    const { clientX, clientY, timeStamp } = event;
    const { scrollLeft, scrollTop } = list;
    const first = api.selectedScrollSnap();
    const at = () => Math.abs(list.scrollLeft) + Math.abs(list.scrollTop);
    const start = at();
    const stop = new AbortController();
    function move(to: MouseEvent) {
      if (!to.buttons) return drop(to);
      const [x, y] = [clientX - to.clientX, clientY - to.clientY];
      if (Math.abs(x) + Math.abs(y) > 5) list.dataset.dragging = "";
      if (list.dataset.dragging === undefined) return;
      list.scrollTo({ left: scrollLeft + x, top: scrollTop + y, behavior: "instant" });
    }
    function drop(to: MouseEvent) {
      stop.abort();
      if (list.dataset.dragging === undefined) return;
      const last = api.selectedScrollSnap();
      const flicked = last === first && to.timeStamp - timeStamp < 300;
      api.scrollTo(flicked ? first + Math.sign(at() - start) : last);
      delete list.dataset.dragging;
    }
    window.addEventListener("mousemove", move, { signal: stop.signal });
    window.addEventListener("mouseup", drop, { signal: stop.signal });
  }
  // As in Embla: the view hides the row's margin, which the slides' padding fills.
  return (
    <div ref={theirs} className="overflow-hidden" {...props}>
      <div
        ref={carouselRef}
        tabIndex={0}
        className={classes[orientation]}
        onScroll={(event) => {
          scrolled();
          onScroll?.(event);
        }}
        onMouseDown={drag}
      >
        {children}
      </div>
    </div>
  );
}

function CarouselSlide({ classes, ...props }: React.ComponentProps<"div"> & Classes) {
  const { orientation } = useCarousel();
  return (
    <div role="group" aria-roledescription="slide" className={classes[orientation]} {...props} />
  );
}

function CarouselButton({
  to,
  ...props
}: React.ComponentProps<"button"> & { to: "Prev" | "Next" }) {
  const carousel = useCarousel();
  return (
    <button
      type="button"
      disabled={!carousel[`canScroll${to}`]}
      {...merge({ onClick: carousel[`scroll${to}`] }, props)}
    />
  );
}

export {
  CarouselButton,
  CarouselList,
  CarouselRoot,
  CarouselSlide,
  useCarousel,
  type CarouselApi,
  type CarouselPlugin,
  type CarouselProps,
};
