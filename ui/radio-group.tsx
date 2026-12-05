import { cn } from "./lib/cn";
import { Radio, RadioFieldset, type RadioGroupProps, type RadioProps } from "./radio-group-client";

function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioFieldset
      data-slot="radio-group"
      className={cn("grid w-full min-w-0 gap-2", className)}
      {...props}
    />
  );
}

function RadioGroupItem({ className, ...props }: RadioProps) {
  return (
    <Radio
      data-slot="radio-group-item"
      className={cn(
        "peer grid size-4 shrink-0 appearance-none place-content-center rounded-full border border-input before:size-2 before:rounded-full checked:border-primary checked:before:bg-primary disabled:opacity-50 aria-invalid:border-destructive forced-colors:appearance-auto",
        className,
      )}
      {...props}
    />
  );
}

export { RadioGroup, RadioGroupItem };
