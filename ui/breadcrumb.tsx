import type * as React from "react";

import { ChevronRightIcon, EllipsisIcon } from "./icons";
import { cn } from "./lib/cn";
import { Link } from "./link";

function Breadcrumb(props: React.ComponentProps<"nav">) {
  return <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn("flex flex-wrap items-center gap-2 wrap-break-word", className)}
      {...props}
    />
  );
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-2", className)}
      {...props}
    />
  );
}

function BreadcrumbLink({ className, ...props }: React.ComponentProps<typeof Link>) {
  return <Link data-slot="breadcrumb-link" className={cn("underline", className)} {...props} />;
}

function BreadcrumbPage(props: React.ComponentProps<"span">) {
  return (
    <span
      role="link"
      aria-disabled="true"
      aria-current="page"
      data-slot="breadcrumb-page"
      {...props}
    />
  );
}

function BreadcrumbSeparator({ children, ...props }: React.ComponentProps<"li">) {
  return (
    <li role="presentation" aria-hidden="true" data-slot="breadcrumb-separator" {...props}>
      {children ?? <ChevronRightIcon size={14} className="rtl:rotate-180" />}
    </li>
  );
}

function BreadcrumbEllipsis(props: React.ComponentProps<"span">) {
  return (
    <span role="presentation" aria-hidden="true" data-slot="breadcrumb-ellipsis" {...props}>
      <EllipsisIcon size={16} />
    </span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
