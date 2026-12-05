import type * as React from "react";

import { XIcon } from "./icons";
import { trigger, type TriggerProps } from "./lib/button-variants";
import { cn } from "./lib/cn";
import {
  Modal,
  ModalClose,
  ModalContent,
  ModalTrigger,
  PopupDescription,
  PopupTitle,
  type ModalContentProps,
} from "./popup";

function Sheet(props: React.ComponentProps<typeof Modal>) {
  return <Modal {...props} />;
}

function SheetTrigger(props: TriggerProps) {
  return <ModalTrigger data-slot="sheet-trigger" {...trigger(props)} />;
}

function SheetClose(props: TriggerProps) {
  return <ModalClose data-slot="sheet-close" {...trigger(props)} />;
}

const sides = {
  top: "mb-auto w-full max-w-none border-b",
  right: "ml-auto h-dvh max-h-none w-3/4 max-w-sm border-l",
  bottom: "mt-auto w-full max-w-none border-t",
  left: "mr-auto h-dvh max-h-none w-3/4 max-w-sm border-r",
};

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: ModalContentProps & { side?: keyof typeof sides; showCloseButton?: boolean }) {
  return (
    <ModalContent
      data-slot="sheet-content"
      data-side={side}
      className={cn(
        "fixed inset-0 z-50 flex flex-col gap-4 overflow-y-auto border-border bg-popover text-popover-foreground backdrop:bg-black/50",
        sides[side],
        className,
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <SheetClose variant="ghost" size="icon-sm" className="absolute end-2 top-2">
          <XIcon aria-hidden />
          <span className="sr-only">Close</span>
        </SheetClose>
      )}
    </ModalContent>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("grid gap-1 p-4", className)} {...props} />;
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="sheet-footer" className={cn("mt-auto grid gap-2 p-4", className)} {...props} />
  );
}

function SheetTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <PopupTitle
      data-slot="sheet-title"
      className={cn("font-heading font-bold", className)}
      {...props}
    />
  );
}

function SheetDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <PopupDescription
      data-slot="sheet-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
