import { ArrowDownIcon } from "./icons";
import { trigger, type ButtonVariants } from "./lib/button-variants";
import { cn } from "./lib/cn";
import type { PartProps } from "./lib/shared";
import {
  MessageScrollerEntry,
  MessageScrollerJump,
  MessageScrollerList,
  MessageScrollerPane,
  MessageScrollerProvider,
  MessageScrollerRoot,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "./message-scroller-client";

function MessageScroller({ className, ...props }: PartProps<typeof MessageScrollerRoot>) {
  return (
    <MessageScrollerRoot
      data-slot="message-scroller"
      className={cn("relative flex size-full min-h-0 flex-col overflow-hidden", className)}
      {...props}
    />
  );
}

function MessageScrollerViewport({ className, ...props }: PartProps<typeof MessageScrollerPane>) {
  return (
    <MessageScrollerPane
      data-slot="message-scroller-viewport"
      className={cn(
        "size-full min-h-0 min-w-0 overflow-y-auto overscroll-contain contain-content data-pending-scroll:invisible",
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerContent({ className, ...props }: PartProps<typeof MessageScrollerList>) {
  return (
    <MessageScrollerList
      data-slot="message-scroller-content"
      className={cn("flex h-max min-h-full flex-col gap-6", className)}
      {...props}
    />
  );
}

function MessageScrollerItem({
  className,
  scrollAnchor = false,
  ...props
}: PartProps<typeof MessageScrollerEntry>) {
  return (
    <MessageScrollerEntry
      data-slot="message-scroller-item"
      scrollAnchor={scrollAnchor}
      className={cn(
        "min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]",
        className,
      )}
      {...props}
    />
  );
}

function MessageScrollerButton({
  className,
  children,
  direction = "end",
  variant = "secondary",
  size = "icon-sm",
  ...props
}: PartProps<typeof MessageScrollerJump> & ButtonVariants) {
  return (
    <MessageScrollerJump
      data-slot="message-scroller-button"
      data-direction={direction}
      direction={direction}
      {...trigger({
        variant,
        size,
        className: cn(
          "absolute start-1/2 -translate-x-1/2 border-border bg-background text-foreground data-[active=false]:invisible data-[direction=end]:bottom-4 data-[direction=start]:top-4 data-[direction=start]:[&_svg]:rotate-180 rtl:translate-x-1/2",
          className,
        ),
        ...props,
      })}
    >
      {children ?? (
        <>
          <ArrowDownIcon aria-hidden />
          <span className="sr-only">
            {direction === "end" ? "Scroll to end" : "Scroll to start"}
          </span>
        </>
      )}
    </MessageScrollerJump>
  );
}

export {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerButton,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
};
