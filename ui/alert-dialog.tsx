import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { Button } from "./button";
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
  type PopupProps,
} from "./popup";

function AlertDialog(props: PopupProps) {
  return <Modal {...props} />;
}

function AlertDialogTrigger(props: TriggerProps) {
  return <ModalTrigger data-slot="alert-dialog-trigger" {...trigger(props)} />;
}

const alertDialogContentVariants = cva(
  "group/alert-dialog-content m-auto grid max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] gap-4 overflow-y-auto rounded-lg border border-border bg-popover p-6 text-popover-foreground backdrop:bg-black/50",
  {
    variants: {
      size: {
        default: "max-w-lg",
        sm: "max-w-xs",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

function AlertDialogContent({
  className,
  size = "default",
  ...props
}: ModalContentProps & VariantProps<typeof alertDialogContentVariants>) {
  return (
    <ModalContent
      role="alertdialog"
      closedby="closerequest"
      data-slot="alert-dialog-content"
      data-size={size}
      className={cn(alertDialogContentVariants({ size }), className)}
      {...props}
    />
  );
}

function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-dialog-header" className={cn("grid gap-2", className)} {...props} />;
}

function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn("flex flex-wrap justify-end gap-2", className)}
      {...props}
    />
  );
}

function AlertDialogMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-dialog-media"
      className={cn("flex size-10 items-center justify-center", className)}
      {...props}
    />
  );
}

function AlertDialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <PopupTitle
      data-slot="alert-dialog-title"
      className={cn("font-heading font-bold", className)}
      {...props}
    />
  );
}

function AlertDialogDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <PopupDescription
      data-slot="alert-dialog-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function AlertDialogAction(props: React.ComponentProps<typeof Button>) {
  return <Button data-slot="alert-dialog-action" {...props} />;
}

function AlertDialogCancel({ variant = "outline", ...props }: TriggerProps) {
  return <ModalClose data-slot="alert-dialog-cancel" {...trigger({ variant, ...props })} />;
}

// A <dialog> is in the top layer and its backdrop is ::backdrop, so these render nothing of their own.
function AlertDialogPortal({ children }: { children?: React.ReactNode }) {
  return children;
}

const AlertDialogOverlay: React.FC<React.ComponentProps<"div">> = () => null;

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
};
