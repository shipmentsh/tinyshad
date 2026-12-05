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

function Dialog(props: React.ComponentProps<typeof Modal>) {
  return <Modal {...props} />;
}

function DialogTrigger(props: TriggerProps) {
  return <ModalTrigger data-slot="dialog-trigger" {...trigger(props)} />;
}

function DialogClose(props: TriggerProps) {
  return <ModalClose data-slot="dialog-close" {...trigger(props)} />;
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: ModalContentProps & { showCloseButton?: boolean }) {
  return (
    <ModalContent
      data-slot="dialog-content"
      className={cn(
        "fixed inset-0 z-50 m-auto grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg gap-4 overflow-y-auto rounded-lg border border-border bg-popover p-6 text-popover-foreground backdrop:bg-black/50",
        className,
      )}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogClose variant="ghost" size="icon-sm" className="absolute end-2 top-2">
          <XIcon aria-hidden />
          <span className="sr-only">Close</span>
        </DialogClose>
      )}
    </ModalContent>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="dialog-header" className={cn("grid gap-2", className)} {...props} />;
}

function DialogFooter({
  className,
  children,
  showCloseButton = false,
  ...props
}: React.ComponentProps<"div"> & { showCloseButton?: boolean }) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-wrap justify-end gap-2", className)}
      {...props}
    >
      {children}
      {showCloseButton && <DialogClose variant="outline">Close</DialogClose>}
    </div>
  );
}

function DialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <PopupTitle
      data-slot="dialog-title"
      className={cn("font-heading font-bold", className)}
      {...props}
    />
  );
}

function DialogDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <PopupDescription
      data-slot="dialog-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

// A <dialog> is in the top layer and its backdrop is ::backdrop, so these render nothing of their own.
function DialogPortal({ children }: { children?: React.ReactNode }) {
  return children;
}

const DialogOverlay: React.FC<React.ComponentProps<"div">> = () => null;

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
