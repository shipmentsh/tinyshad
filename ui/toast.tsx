"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import type * as React from "react";

import {
  CircleCheckIcon,
  InfoIcon,
  LoaderIcon,
  OctagonXIcon,
  TriangleAlertIcon,
  XIcon,
} from "./icons";
import { layer, useTopModal } from "./layer";
import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";
import type { PartProps } from "./lib/shared";

export const start = "idle";

const toast = ToastPrimitive.createToastManager();

function ToastProvider(props: React.ComponentProps<typeof ToastPrimitive.Provider>) {
  return <ToastPrimitive.Provider {...props} />;
}

function ToastPortal({ className, ...props }: PartProps<typeof ToastPrimitive.Portal>) {
  return (
    <ToastPrimitive.Portal
      data-slot="toast-portal"
      container={useTopModal()}
      className={cn("contents", className)}
      {...props}
    />
  );
}

function ToastViewport({ className, ...props }: PartProps<typeof ToastPrimitive.Viewport>) {
  return (
    <ToastPrimitive.Viewport
      render={layer}
      data-slot="toast-viewport"
      className={cn(
        "fixed inset-x-4 top-auto bottom-4 flex w-auto flex-col-reverse gap-2 sm:start-auto sm:w-96",
        className,
      )}
      {...props}
    />
  );
}

function Toast({ className, ...props }: PartProps<typeof ToastPrimitive.Root>) {
  return (
    <ToastPrimitive.Root
      data-slot="toast"
      className={cn(
        "translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y) rounded-md border border-border bg-popover text-popover-foreground select-none data-limited:hidden",
        className,
      )}
      {...props}
    />
  );
}

function ToastContent({ className, ...props }: PartProps<typeof ToastPrimitive.Content>) {
  return (
    <ToastPrimitive.Content
      data-slot="toast-content"
      className={cn("flex items-center gap-3 p-4", className)}
      {...props}
    />
  );
}

function ToastTitle({ className, ...props }: PartProps<typeof ToastPrimitive.Title>) {
  return (
    <ToastPrimitive.Title
      data-slot="toast-title"
      className={cn("font-bold", className)}
      {...props}
    />
  );
}

function ToastDescription({ className, ...props }: PartProps<typeof ToastPrimitive.Description>) {
  return (
    <ToastPrimitive.Description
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
}: PartProps<typeof ToastPrimitive.Action> & ButtonVariants) {
  return (
    <ToastPrimitive.Action data-slot="toast-action" {...trigger({ variant, size, ...props })} />
  );
}

function ToastClose({
  children,
  variant = "ghost",
  size = "icon-sm",
  ...props
}: PartProps<typeof ToastPrimitive.Close> & ButtonVariants) {
  return (
    <ToastPrimitive.Close
      aria-label="Close toast"
      data-slot="toast-close"
      {...trigger({ variant, size, ...props })}
    >
      {children ?? <XIcon aria-hidden />}
    </ToastPrimitive.Close>
  );
}

const icons = {
  success: <CircleCheckIcon aria-hidden size={16} />,
  info: <InfoIcon aria-hidden size={16} />,
  warning: <TriangleAlertIcon aria-hidden size={16} />,
  error: <OctagonXIcon aria-hidden size={16} />,
  loading: <LoaderIcon aria-hidden size={16} className="animate-spin" />,
};

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager();
  return toasts.map((item) => (
    <Toast key={item.id} toast={item}>
      <ToastContent>
        {icons[item.type as keyof typeof icons]}
        <div className="min-w-0 flex-1">
          <ToastTitle />
          <ToastDescription />
        </div>
        <ToastAction />
        <ToastClose />
      </ToastContent>
    </Toast>
  ));
}

function Toaster({
  children,
  toastManager = toast,
  ...props
}: React.ComponentProps<typeof ToastPrimitive.Provider>) {
  return (
    <ToastProvider toastManager={toastManager} {...props}>
      {children}
      <ToastPortal>
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      </ToastPortal>
    </ToastProvider>
  );
}

const createToastManager = ToastPrimitive.createToastManager;
const useToastManager = ToastPrimitive.useToastManager;

export {
  Toaster,
  Toast,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastPortal,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  createToastManager,
  toast,
  useToastManager,
};
