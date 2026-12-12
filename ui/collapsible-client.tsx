"use client";

import * as React from "react";

import { merge, omit } from "./lib/merge";
import { useLatest, useMark, useRefs, useValue } from "./lib/shared";

export const hydrate = "use";

type CollapsibleProps = React.ComponentProps<"div"> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
};

const CollapsibleContext = React.createContext<{
  id: string;
  setId: (id: string | undefined) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  disabled?: boolean;
} | null>(null);

function useCollapsible() {
  const collapsible = React.useContext(CollapsibleContext);
  if (!collapsible) throw new Error("This part has to be in a Collapsible.");
  return collapsible;
}

function CollapsibleRoot({
  open: given,
  defaultOpen = false,
  onOpenChange,
  disabled,
  ...props
}: CollapsibleProps) {
  const own = React.useId();
  const [id = own, setId] = React.useState<string>();
  const [open, setOpen] = useValue(given, defaultOpen, onOpenChange);
  return (
    <CollapsibleContext.Provider value={{ id, setId, open, setOpen, disabled }}>
      <div
        data-open={open ? "" : undefined}
        data-closed={open ? undefined : ""}
        data-disabled={disabled ? "" : undefined}
        {...props}
      />
    </CollapsibleContext.Provider>
  );
}

function CollapsibleButton(props: React.ComponentProps<"button">) {
  const { id, open, setOpen, disabled } = useCollapsible();
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={id}
      data-panel-open={open ? "" : undefined}
      {...merge({ onClick: () => setOpen(!open) }, props)}
      disabled={disabled || props.disabled}
    />
  );
}

// What's closed stays in the page.
function CollapsiblePanel({
  hiddenUntilFound,
  ref: theirs,
  ...props
}: React.ComponentProps<"div"> & { keepMounted?: boolean; hiddenUntilFound?: boolean }) {
  const { id, setId, open, setOpen } = useCollapsible();
  const ref = React.useRef<HTMLDivElement>(null);
  useMark(setId, props.id);
  // React's hidden is only on or off.
  React.useLayoutEffect(() => {
    if (hiddenUntilFound && !open) ref.current!.setAttribute("hidden", "until-found");
  }, [hiddenUntilFound, open]);
  const found = useLatest(() => setOpen(true));
  React.useEffect(() => {
    const panel = ref.current!;
    panel.addEventListener("beforematch", found);
    return () => panel.removeEventListener("beforematch", found);
  }, [found]);
  return (
    <div
      id={id}
      ref={useRefs(ref, theirs)}
      hidden={!open}
      data-open={open ? "" : undefined}
      data-closed={open ? undefined : ""}
      {...omit(props, "keepMounted")}
    />
  );
}

export { CollapsibleButton, CollapsiblePanel, CollapsibleRoot, type CollapsibleProps };
