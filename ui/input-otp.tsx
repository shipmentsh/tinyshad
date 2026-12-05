import type * as React from "react";

import { MinusIcon } from "./icons";
import { OTPInput, OTPSlot } from "./input-otp-client";
import { cn } from "./lib/cn";

function InputOTP({
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & { containerClassName?: string }) {
  return (
    <OTPInput
      data-slot="input-otp"
      spellCheck={false}
      containerClassName={cn("flex items-center has-disabled:opacity-50", containerClassName)}
      {...props}
    />
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="input-otp-group" className={cn("flex items-center", className)} {...props} />
  );
}

function InputOTPSlot({ className, ...props }: React.ComponentProps<typeof OTPSlot>) {
  return (
    <OTPSlot
      data-slot="input-otp-slot"
      className={cn(
        "relative flex size-9 items-center justify-center border-y border-e border-input first:rounded-s-md first:border-s last:rounded-e-md aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:outline-2 data-[active=true]:outline-ring",
        className,
      )}
      {...props}
    />
  );
}

function InputOTPSeparator(props: React.ComponentProps<"div">) {
  return (
    <div role="separator" data-slot="input-otp-separator" {...props}>
      <MinusIcon aria-hidden size={16} />
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
