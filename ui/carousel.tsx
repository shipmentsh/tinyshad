import type * as React from "react";

import {
  CarouselButton,
  CarouselList,
  CarouselRoot,
  useCarousel,
  type CarouselApi,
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

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <CarouselList
      data-slot="carousel-content"
      className={cn(
        "flex w-full snap-x snap-mandatory gap-4 overflow-auto overscroll-contain [scrollbar-width:none] group-data-[orientation=vertical]/carousel:snap-y group-data-[orientation=vertical]/carousel:flex-col data-dragging:snap-none data-dragging:*:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        "min-w-0 shrink-0 basis-full snap-center group-data-[align=end]/carousel:snap-end group-data-[align=start]/carousel:snap-start",
        className,
      )}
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
      <ChevronLeftIcon className="group-data-[orientation=vertical]/carousel:rotate-90 rtl:group-data-[orientation=horizontal]/carousel:rotate-180" />
      <span className="sr-only">Previous slide</span>
    </CarouselButton>
  );
}

function CarouselNext({ variant = "outline", size = "icon-sm", ...props }: TriggerProps) {
  return (
    <CarouselButton to="Next" data-slot="carousel-next" {...trigger({ variant, size, ...props })}>
      <ChevronRightIcon className="group-data-[orientation=vertical]/carousel:rotate-90 rtl:group-data-[orientation=horizontal]/carousel:rotate-180" />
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
};
