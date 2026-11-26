import type * as React from "react";

function Link(props: React.ComponentProps<"a"> & { href: string }) {
  return <a {...props} />;
}

export { Link };
