import type * as React from "react";

import { Link } from "./link";

type Tag = "button" | "div" | "span";
type LinkProps = React.ComponentProps<typeof Link>;

type OrLinkProps<Plain extends Tag> =
  | (React.ComponentProps<Plain> & { href?: undefined })
  | LinkProps;

/** A link with href, and the tag without. */
function OrLink({
  tag: Plain,
  href,
  ...props
}: { tag: Tag; href?: LinkProps["href"] } & Record<string, unknown>) {
  if (href !== undefined) return <Link href={href} {...props} />;
  return <Plain type={Plain === "button" ? "button" : undefined} {...props} />;
}

export { OrLink, type OrLinkProps };
