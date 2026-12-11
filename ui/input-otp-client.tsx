"use client";

import { OTPInput, OTPInputContext } from "input-otp";
import * as React from "react";

export const hydrate = "use";

function OTPSlot({ index, ...props }: React.ComponentProps<"div"> & { index: number }) {
  const { char, hasFakeCaret, isActive } = React.useContext(OTPInputContext)?.slots[index] ?? {};
  return (
    <div data-active={isActive} {...props}>
      {char}
      {hasFakeCaret && <div className="pointer-events-none absolute h-4 w-px bg-foreground" />}
    </div>
  );
}

export { OTPInput, OTPSlot };
