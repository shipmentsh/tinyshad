import type * as React from "react";

const areas = {
  top: ["self-block-start", "self-inline-end", "self-inline-start"],
  bottom: ["self-block-end", "self-inline-end", "self-inline-start"],
  left: ["left", "bottom", "top"],
  right: ["right", "bottom", "top"],
  "inline-start": ["self-inline-start", "self-block-end", "self-block-start"],
  "inline-end": ["self-inline-end", "self-block-end", "self-block-start"],
};

type AnchorProps = {
  align?: "start" | "center" | "end";
  alignOffset?: number;
  side?: keyof typeof areas;
  sideOffset?: number;
};

/** Puts a popup beside its trigger, and on the other side when there's no room. */
function anchored({
  align = "center",
  alignOffset = 0,
  side = "bottom",
  sideOffset = 4,
}: AnchorProps): React.CSSProperties {
  const [at, after, before] = areas[side];
  const along = { start: `span-${after}`, center: "span-all", end: `span-${before}` }[align];
  const edge = align === "center" ? 5 : 0;
  const beside = !at?.startsWith("self-block");
  return {
    positionArea: `${at} ${along}`,
    positionTryFallbacks: "flip-block, flip-inline",
    margin: beside ? `${edge}px ${sideOffset}px` : `${sideOffset}px ${edge}px`,
    translate: beside ? `0 ${alignOffset}px` : `${alignOffset}px 0`,
  };
}

export { anchored, type AnchorProps };
