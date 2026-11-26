import { cn } from "./lib/cn";
import { SliderRoot, type SliderProps } from "./slider-client";

function Slider<Value extends number | readonly number[]>({
  className,
  ...props
}: SliderProps<Value>) {
  return (
    <SliderRoot
      data-slot="slider"
      className={cn(
        "group/slider data-disabled:opacity-50 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
        className,
      )}
      {...props}
    />
  );
}

export { Slider };
