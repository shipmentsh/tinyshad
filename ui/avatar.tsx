import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "./lib/cn";
import { merge } from "./lib/merge";

const avatarVariants = cva(
  "group/avatar relative flex shrink-0 rounded-full bg-muted select-none",
  {
    variants: {
      size: {
        default: "size-8",
        sm: "size-6",
        lg: "size-10",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

function Avatar({
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof avatarVariants>) {
  const parts = React.Children.toArray(children).filter(React.isValidElement<{ alt?: string }>);
  const isNamed = parts.some(({ type, props }) => type === AvatarImage && props.alt !== undefined);
  return (
    <span
      data-slot="avatar"
      data-size={size}
      className={cn(avatarVariants({ size }), className)}
      {...props}
    >
      {React.Children.map(children, (part) =>
        isNamed && React.isValidElement<React.AriaAttributes>(part) && part.type === AvatarFallback
          ? React.cloneElement(part, { "aria-hidden": true })
          : part,
      )}
    </span>
  );
}

// It's 100 times as big and scaled back, which makes Safari's icon for a broken image too small to see.
function AvatarImage({
  className,
  alt,
  onLoadingStatusChange: changed,
  ref,
  ...props
}: React.ComponentProps<"img"> & {
  onLoadingStatusChange?: (status: "loaded" | "error") => void;
}) {
  // An image can be done before the page hydrates, and then it has no load event.
  function done(image: HTMLImageElement | null) {
    if (image?.complete) changed?.(image.naturalWidth ? "loaded" : "error");
    if (typeof ref === "function") return ref(image);
    if (ref) ref.current = image;
  }
  return (
    <>
      <span className={cn("absolute inset-0 overflow-clip rounded-full object-cover", className)}>
        <img
          alt=""
          ref={changed ? done : ref}
          data-slot="avatar-image"
          className="absolute top-0 left-0 size-[10000%] max-w-none origin-top-left scale-1 object-[inherit] [object-fit:inherit]"
          {...merge(
            changed && { onLoad: () => changed("loaded"), onError: () => changed("error") },
            props,
          )}
        />
      </span>
      {alt && <span role="img" aria-label={alt} className="sr-only" />}
    </>
  );
}

function AvatarFallback({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full text-sm group-data-[size=sm]/avatar:text-xs",
        className,
      )}
      {...props}
    />
  );
}

function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute end-0 bottom-0 flex size-2.5 items-center justify-center rounded-full bg-primary text-primary-foreground group-data-[size=lg]/avatar:size-3 group-data-[size=sm]/avatar:size-2 [&>svg]:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden",
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background",
        className,
      )}
      {...props}
    />
  );
}

function AvatarGroupCount({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm ring-2 ring-background group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6 [&>svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarBadge };
