import type { CarouselApi, CarouselPlugin } from "./carousel-client";

type AutoplayOptions = {
  delay?: number;
  playOnInit?: boolean;
  stopOnInteraction?: boolean;
  stopOnMouseEnter?: boolean;
  stopOnFocusIn?: boolean;
  stopOnLastSnap?: boolean;
};

type AutoplayType = CarouselPlugin & {
  options: AutoplayOptions;
  play: () => void;
  stop: () => void;
  reset: () => void;
  isPlaying: () => boolean;
};

/** Embla's autoplay plugin, for the carousel: `plugins={[Autoplay({ delay: 2000 })]}`. */
function Autoplay({
  delay = 4000,
  playOnInit = true,
  stopOnInteraction = true,
  stopOnMouseEnter = false,
  stopOnFocusIn = true,
  stopOnLastSnap = false,
}: AutoplayOptions = {}): AutoplayType {
  let api: CarouselApi | undefined;
  let timer = 0;
  let playing = false;
  let stopped = new AbortController();
  function next() {
    if (!api) return;
    const last = api.selectedScrollSnap() === api.scrollSnapList().length - 1;
    if (last && stopOnLastSnap) return plugin.stop();
    if (api.canScrollNext()) api.scrollNext();
    else api.scrollTo(0);
    timer = window.setTimeout(next, delay);
  }
  const plugin: AutoplayType = {
    name: "autoplay",
    options: {
      delay,
      playOnInit,
      stopOnInteraction,
      stopOnMouseEnter,
      stopOnFocusIn,
      stopOnLastSnap,
    },
    init(given) {
      api = given;
      stopped = new AbortController();
      const root = given.rootNode();
      const on = (event: string, run: () => void) =>
        root.addEventListener(event, run, { signal: stopped.signal });
      const pause = () => (stopOnInteraction ? plugin.destroy() : plugin.stop());
      on("pointerdown", pause);
      on("wheel", pause);
      on("keydown", pause);
      if (stopOnMouseEnter) {
        on("mouseenter", plugin.stop);
        if (!stopOnInteraction) on("mouseleave", plugin.play);
      }
      if (stopOnFocusIn) on("focusin", plugin.stop);
      if (playOnInit && !matchMedia("(prefers-reduced-motion: reduce)").matches) plugin.play();
    },
    destroy() {
      plugin.stop();
      stopped.abort();
    },
    play() {
      clearTimeout(timer);
      playing = true;
      timer = window.setTimeout(next, delay);
    },
    stop() {
      clearTimeout(timer);
      playing = false;
    },
    reset() {
      if (playing) plugin.play();
    },
    isPlaying: () => playing,
  };
  return plugin;
}

export default Autoplay;
export { Autoplay, type AutoplayOptions, type AutoplayType };
