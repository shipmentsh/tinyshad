"use client";

import * as React from "react";

import { merge } from "./lib/merge";

export const hydrate = "use";

function CopyButton({
  value,
  icon,
  copiedIcon,
  ...props
}: React.ComponentProps<"button"> & {
  value: string;
  icon: React.ReactNode;
  copiedIcon: React.ReactNode;
}) {
  const [copied, setCopied] = React.useState(false);
  React.useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);
  function copy() {
    void navigator.clipboard?.writeText(value).then(
      () => setCopied(true),
      () => {},
    );
  }
  return (
    <>
      <button
        type="button"
        data-copied={copied || undefined}
        aria-label={copied ? "Copied" : "Copy"}
        {...merge({ onClick: copy }, props)}
      >
        {copied ? copiedIcon : icon}
      </button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </>
  );
}

export { CopyButton };
