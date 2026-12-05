"use client";

const own = (popup: HTMLElement) =>
  popup
    .getAnimations({ subtree: true })
    .filter(({ effect }) => (effect as KeyframeEffect).target === popup)
    .filter((animation) => (animation as CSSTransition).transitionProperty !== "overlay")
    // Those that end.
    .filter(({ effect }) => effect!.getComputedTiming().endTime !== Infinity)
    .filter(({ playState }) => playState !== "paused");

const done = (animations: Animation[]) =>
  Promise.allSettled(animations.map(({ finished }) => finished));

/** Closes a dialog when its closing animation is over. */
export async function shut(dialog: HTMLDialogElement) {
  if (!dialog.open || dialog.dataset.endingStyle !== undefined) return;
  dialog.dataset.endingStyle = "";
  const animations = own(dialog);
  if (animations.length) await done(animations);
  // It can have been opened again.
  if (dialog.dataset.endingStyle === undefined) return;
  delete dialog.dataset.endingStyle;
  dialog.close();
}

const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));

/** Shows a popover that's about to close until its closing animation is over. */
export async function leave(popover: HTMLElement) {
  popover.dataset.endingStyle = "";
  await frame();
  await done(own(popover));
  delete popover.dataset.endingStyle;
}

/** Waits for the opening animation, which starts the frame after it opens. */
export async function entered(popup: HTMLElement) {
  await frame();
  await done(own(popup));
}

const opposite: Record<string, string> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
  start: "end",
  end: "start",
};

const center = (element: Element) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
};

/**
 * Says on which side of its trigger a popover that's about to open is, and keeps it there.
 * Firefox and Safari lose some styles of one that they put on its other side.
 */
export function settle(popover: HTMLElement, trigger: Element, side: string, area: string) {
  delete popover.dataset.endingStyle;
  popover.dataset.side = side;
  popover.style.setProperty("position-area", area);
  requestAnimationFrame(() => {
    const [at, to] = [center(popover), center(trigger)];
    const upright = /top|bottom/.test(side);
    const first = /top|left/.test(side);
    const rtl = side.startsWith("inline") && getComputedStyle(trigger).direction === "rtl";
    const before = upright ? at.y < to.y : at.x < to.x !== rtl;
    if (before !== (first || side === "inline-start")) {
      const other = (word: string) => opposite[word]!;
      popover.dataset.side = side.replace(/\w+$/, other);
      popover.style.setProperty("position-area", area.replace(/start|end|left|right/, other));
    }
    const near = (upright ? at.y < to.y : at.x < to.x) ? "100%" : "0%";
    const x = upright ? `${to.x - at.x + popover.offsetWidth / 2}px` : near;
    const y = upright ? near : `${to.y - at.y + popover.offsetHeight / 2}px`;
    popover.style.setProperty("--transform-origin", `${x} ${y}`);
  });
}
