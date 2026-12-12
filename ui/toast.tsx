import type * as React from "react";

import {
  CircleCheckIcon,
  InfoIcon,
  LoaderIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "./icons";
import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";
import {
  ToastActionPart,
  ToastClosePart,
  ToastDescriptionPart,
  ToastList,
  ToastPortal,
  ToastProvider,
  ToastRoot,
  ToastTitlePart,
  ToastViewport as ToastViewportPart,
  createToastManager,
  toast,
  useToastManager,
} from "./toast-client";

function ToastViewport({ className, ...props }: React.ComponentProps<typeof ToastViewportPart>) {
  return (
    <ToastViewportPart
      data-slot="toast-viewport"
      className={cn(
        "popup fixed inset-x-4 top-auto bottom-4 flex w-auto flex-col-reverse gap-2 overflow-visible bg-transparent text-inherit sm:start-auto sm:w-96",
        className,
      )}
      {...props}
    />
  );
}

function Toast({ className, ...props }: React.ComponentProps<typeof ToastRoot>) {
  return (
    <ToastRoot
      data-slot="toast"
      className={cn(
        "translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y) rounded-md border border-border bg-popover text-popover-foreground select-none data-limited:hidden",
        className,
      )}
      {...props}
    />
  );
}

/** Every type's icon, rendered here, and the toast's type shows its own. */
function ToastIcon() {
  return (
    <span data-slot="toast-icon" aria-hidden className="contents">
      <CircleCheckIcon
        size={16}
        className="hidden [[data-slot=toast][data-type=success]_&]:block"
      />
      <InfoIcon size={16} className="hidden [[data-slot=toast][data-type=info]_&]:block" />
      <TriangleAlertIcon
        size={16}
        className="hidden [[data-slot=toast][data-type=warning]_&]:block"
      />
      <OctagonXIcon size={16} className="hidden [[data-slot=toast][data-type=error]_&]:block" />
      <LoaderIcon
        size={16}
        className="hidden animate-spin [[data-slot=toast][data-type=loading]_&]:block"
      />
    </span>
  );
}

function ToastContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="toast-content"
      className={cn("flex items-center gap-3 p-4", className)}
      {...props}
    />
  );
}

function ToastTitle({ className, ...props }: React.ComponentProps<typeof ToastTitlePart>) {
  return (
    <ToastTitlePart data-slot="toast-title" className={cn("font-bold", className)} {...props} />
  );
}

function ToastDescription({
  className,
  ...props
}: React.ComponentProps<typeof ToastDescriptionPart>) {
  return (
    <ToastDescriptionPart
      data-slot="toast-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  );
}

function ToastAction({
  variant = "outline",
  size = "sm",
  ...props
}: React.ComponentProps<typeof ToastActionPart> & ButtonVariants) {
  return <ToastActionPart data-slot="toast-action" {...trigger({ variant, size, ...props })} />;
}

function ToastClose({
  children,
  variant = "ghost",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof ToastClosePart> & ButtonVariants) {
  return (
    <ToastClosePart
      aria-label="Close toast"
      data-slot="toast-close"
      {...trigger({ variant, size, ...props })}
    >
      {children ?? <XIcon aria-hidden />}
    </ToastClosePart>
  );
}

function Toaster({ children, ...props }: React.ComponentProps<typeof ToastProvider>) {
  return (
    <ToastProvider {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList>
            <Toast>
              <ToastContent>
                <ToastIcon />
                <div className="min-w-0 flex-1">
                  <ToastTitle />
                  <ToastDescription />
                </div>
                <ToastAction />
                <ToastClose />
              </ToastContent>
            </Toast>
          </ToastList>
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastList,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
};
