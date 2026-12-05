import type * as React from "react";

import { cn } from "./lib/cn";
import { Link } from "./link";
import { OnThisPageNav } from "./on-this-page-client";

type OnThisPageProps = React.ComponentProps<"nav"> & {
  items: { id: string; text: React.ReactNode; level?: number }[];
};

function OnThisPage({ items, className, children, ...props }: OnThisPageProps) {
  return (
    <OnThisPageNav
      aria-label="On this page"
      data-slot="on-this-page"
      className={cn("grid text-sm [scroll-target-group:auto]", className)}
      {...props}
    >
      {children}
      {items.map(({ id, text, level = 2 }) => (
        <Link
          key={id}
          href={`#${id}`}
          data-slot="on-this-page-link"
          data-level={level}
          className="py-1 text-muted-foreground hover:text-foreground data-[level=3]:ps-3 data-[level=4]:ps-6 [&:is([aria-current=location],:target-current)]:text-foreground"
        >
          {text}
        </Link>
      ))}
    </OnThisPageNav>
  );
}

export { OnThisPage, type OnThisPageProps };
