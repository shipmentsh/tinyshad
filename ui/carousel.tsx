import type * as React from "react";

import {
  CarouselButton,
  CarouselList,
  CarouselRoot,
  CarouselSlide,
  useCarousel,
  type CarouselApi,
  type CarouselPlugin,
  type CarouselProps,
} from "./carousel-client";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";
import { trigger, type TriggerProps } from "./lib/button-variants";
import { cn } from "./lib/cn";

function Carousel({ className, ...props }: CarouselProps) {
  return (
    <CarouselRoot
      data-slot="carousel"
      className={cn("group/carousel flex flex-wrap gap-2", className)}
      {...props}
    />
  );
}

const row =
  "flex overflow-auto overscroll-contain outline-offset-[-2px] [scrollbar-width:none] data-dragging:snap-none data-dragging:*:pointer-events-none";

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <CarouselList
      data-slot="carousel-content"
      classes={{
        horizontal: cn(row, "-ml-4 snap-x snap-mandatory", className),
        vertical: cn(row, "-mt-4 snap-y snap-mandatory flex-col", className),
      }}
      {...props}
    />
  );
}

const slide =
  "min-w-0 shrink-0 grow-0 basis-full snap-center group-data-[align=end]/carousel:snap-end group-data-[align=start]/carousel:snap-start";

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <CarouselSlide
      data-slot="carousel-item"
      classes={{ horizontal: cn(slide, "pl-4", className), vertical: cn(slide, "pt-4", className) }}
      {...props}
    />
  );
}

function CarouselPrevious({ variant = "outline", size = "icon-sm", ...props }: TriggerProps) {
  return (
    <CarouselButton
      to="Prev"
      data-slot="carousel-previous"
      {...trigger({ variant, size, ...props })}
    >
      <ChevronLeftIcon
        aria-hidden
        className="group-data-[orientation=vertical]/carousel:rotate-90 rtl:group-data-[orientation=horizontal]/carousel:rotate-180"
      />
      <span className="sr-only">Previous slide</span>
    </CarouselButton>
  );
}

function CarouselNext({ variant = "outline", size = "icon-sm", ...props }: TriggerProps) {
  return (
    <CarouselButton to="Next" data-slot="carousel-next" {...trigger({ variant, size, ...props })}>
      <ChevronRightIcon
        aria-hidden
        className="group-data-[orientation=vertical]/carousel:rotate-90 rtl:group-data-[orientation=horizontal]/carousel:rotate-180"
      />
      <span className="sr-only">Next slide</span>
    </CarouselButton>
  );
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  useCarousel,
  type CarouselApi,
  type CarouselPlugin,
};
