"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { modified, taken, useRefs } from "./lib/shared";

/** What has its own use for the arrows and the mouse. */
const BUSY = "input, select, textarea, [contenteditable], audio, video, dialog, [popover]";

type CarouselApi = ReturnType<typeof createApi>;

/** Where a list can stop, as Embla's api says it. */
function createApi(ref: React.RefObject<HTMLDivElement | null>, down: boolean, align: string) {
  const listeners = new Set<() => void>();
  let goal: number | undefined;
  let timer = 0;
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
    const { list, size, room, rtl } = view();
    const boxes = [...list.children].map((child) => child.getBoundingClientRect());
    const first = boxes[0];
    const stops = boxes.map((box) => {
      const start = down
        ? box.top - first!.top
        : rtl
          ? first!.right - box.right
          : box.left - first!.left;
      const free = size - (down ? box.height : box.width);
      const before = { start: 0, center: free / 2, end: free }[align] ?? 0;
      return Math.round(Math.max(0, Math.min(room, start - before)));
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
    const stop = scrollSnapList()[index];
    if (stop === undefined) return;
    goal = index;
    moved();
    const to = down ? { top: stop } : { left: rtl ? -stop : stop };
    list.scrollTo({ ...to, behavior: "smooth" });
  }
  return {
    scrollSnapList,
    selectedScrollSnap,
    scrollTo,
    moved,
    scrollPrev: () => scrollTo((goal ?? selectedScrollSnap()) - 1),
    scrollNext: () => scrollTo((goal ?? selectedScrollSnap()) + 1),
    canScrollPrev: () => view().at > 1,
    canScrollNext: () => view().at < view().room - 1,
    containerNode: () => ref.current!,
    slideNodes: () => [...ref.current!.children] as HTMLElement[],
    on(_event: "select", listener: () => void) {
      listeners.add(listener);
    },
    off(_event: "select", listener: () => void) {
      listeners.delete(listener);
    },
    select() {
      for (const listener of listeners) listener();
    },
  };
}

type CarouselProps = React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
  opts?: { align?: "start" | "center" | "end"; direction?: "ltr" | "rtl" };
  setApi?: (api: CarouselApi) => void;
};

const CarouselContext = React.createContext<{
  carouselRef: React.RefObject<HTMLDivElement | null>;
  api: CarouselApi;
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

function CarouselRoot({ orientation = "horizontal", opts, setApi, ...props }: CarouselProps) {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const align = opts?.align ?? "center";
  const api = React.useMemo(
    () => createApi(carouselRef, orientation === "vertical", align),
    [orientation, align],
  );
  const [at, setAt] = React.useState({ canScrollPrev: false, canScrollNext: true, selected: 0 });
  function measure() {
    const canScrollPrev = api.canScrollPrev();
    const canScrollNext = api.canScrollNext();
    const selected = api.selectedScrollSnap();
    if (selected !== at.selected) api.select();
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
    <CarouselContext.Provider value={{ carouselRef, api, ...at, scrollPrev, scrollNext, measure }}>
      <div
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

function CarouselList({ ref: theirs, ...props }: React.ComponentProps<"div">) {
  const { carouselRef, api, canScrollPrev, canScrollNext, measure } = useCarousel();
  React.useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(carouselRef.current!);
    return () => observer.disconnect();
  });
  function scrolled() {
    api.moved();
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
  return (
    <div
      ref={useRefs(carouselRef, theirs)}
      tabIndex={0}
      {...merge({ onScroll: scrolled, onMouseDown: drag }, props)}
    />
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
  useCarousel,
  type CarouselApi,
  type CarouselProps,
};
