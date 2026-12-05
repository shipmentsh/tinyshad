import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { CopyButton } from "./code-block-client";
import { CheckIcon, CopyIcon } from "./icons";
import { trigger, type TriggerProps } from "./lib/button-variants";
import { cn } from "./lib/cn";

function CodeBlock({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "default" | "destructive";
  size?: "default" | "sm";
}) {
  return (
    <div
      data-slot="code-block"
      data-variant={variant}
      data-size={size}
      className={cn(
        "group/code-block relative w-full min-w-0 overflow-hidden rounded-lg border border-border text-sm data-[size=sm]:text-xs data-[variant=destructive]:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

function CodeBlockHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-header"
      className={cn("flex items-center gap-2 border-b border-border px-4 py-2", className)}
      {...props}
    />
  );
}

function CodeBlockTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-title"
      className={cn("flex min-w-0 items-center gap-2 truncate [&>svg]:size-4", className)}
      {...props}
    />
  );
}

function CodeBlockActions({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-actions"
      className={cn(
        "ms-auto flex items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:bg-background group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1.5 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1.5",
        className,
      )}
      {...props}
    />
  );
}

function CodeBlockCopyButton({
  variant = "ghost",
  size = "icon-xs",
  ...props
}: TriggerProps & { value: string }) {
  return (
    <CopyButton
      data-slot="code-block-copy-button"
      icon={<CopyIcon aria-hidden />}
      copiedIcon={<CheckIcon aria-hidden />}
      {...trigger({ variant, size, ...props })}
    />
  );
}

function CodeBlockContent({
  className,
  children,
  style,
  wrap = false,
  lineNumbers = false,
  startLine = 1,
  ...props
}: React.ComponentProps<"pre"> & { wrap?: boolean; lineNumbers?: boolean; startLine?: number }) {
  const lines = lineNumbers && typeof children === "string" && children.replace(/\n$/, "");
  return (
    <pre
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      data-numbered={lineNumbers || undefined}
      dir="ltr"
      tabIndex={0}
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      className={cn(
        "group/code-block-content overflow-auto py-4 data-wrap:whitespace-pre-wrap group-data-[size=sm]/code-block:py-2",
        className,
      )}
      {...props}
    >
      <code
        data-slot="code-block-code"
        className="grid w-full min-w-max px-4 in-data-wrap:min-w-0 in-data-numbered:*:before:me-4 in-data-numbered:*:before:w-[3ch] in-data-numbered:*:before:shrink-0 in-data-numbered:*:before:text-end in-data-numbered:*:before:text-muted-foreground in-data-numbered:*:before:select-none in-data-numbered:*:before:content-[counter(line)] in-data-numbered:*:before:[counter-increment:line]"
      >
        {lines === false
          ? children
          : lines
              .split("\n")
              .map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)}
      </code>
    </pre>
  );
}

const codeBlockLineVariants = cva("-mx-4 flex px-4", {
  variants: {
    variant: {
      default: "",
      added: "bg-muted after:order-first after:w-[2ch] after:shrink-0 after:content-['+']",
      removed: "bg-muted after:order-first after:w-[2ch] after:shrink-0 after:content-['-']",
      highlighted: "bg-muted",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

function CodeBlockLine({
  className,
  variant = "default",
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>) {
  return (
    <span
      data-slot="code-block-line"
      data-variant={variant}
      className={cn(codeBlockLineVariants({ variant }), className)}
      {...props}
    >
      <span data-slot="code-block-line-content" className="min-w-0">
        {children === "" || React.Children.count(children) === 0 ? "\n" : children}
      </span>
    </span>
  );
}

function CodeBlockFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="code-block-footer"
      className={cn("flex items-center gap-2 border-t border-border px-4 py-2", className)}
      {...props}
    />
  );
}

export {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTitle,
  CodeBlockActions,
  CodeBlockCopyButton,
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockFooter,
};
