"use client";

import * as React from "react";

import { merge } from "./lib/merge";
import { rove, tabStop, useMark, useRefs, useValue } from "./lib/shared";

export const hydrate = "visible";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Value = any;

type TabsProps = Omit<React.ComponentProps<"div">, "defaultValue"> & {
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  orientation?: "horizontal" | "vertical";
};

const TABS = "[role=tab]:enabled";

const TabsContext = React.createContext<{
  id: string;
  ids: Record<string, string | undefined>;
  setIds: React.Dispatch<React.SetStateAction<Record<string, string | undefined>>>;
  value: Value;
  setValue: (value: Value) => void;
  controlled: boolean;
  orientation: "horizontal" | "vertical";
} | null>(null);

function useTabs() {
  const tabs = React.useContext(TabsContext);
  if (!tabs) throw new Error("This part has to be in Tabs.");
  return tabs;
}

/** A tab or a panel of a value, and the ids of both. */
function useTab(value: Value, own: "tab" | "panel", id: string | undefined) {
  const tabs = useTabs();
  const { ids, setIds } = tabs;
  const name = tabs.id + encodeURIComponent(String(value));
  const mark = React.useCallback(
    (given: string | undefined) => setIds((all) => ({ ...all, [name + own]: given })),
    [setIds, name, own],
  );
  useMark(mark, id);
  const idOf = (kind: string) => ids[name + kind] ?? name + kind;
  return { ...tabs, active: tabs.value === value, tab: idOf("tab"), panel: idOf("panel") };
}

function TabsRoot({
  value: given,
  defaultValue = null,
  onValueChange,
  orientation = "horizontal",
  ...props
}: TabsProps) {
  const id = React.useId();
  const [ids, setIds] = React.useState<Record<string, string | undefined>>({});
  const [value, setValue] = useValue(given, defaultValue, onValueChange);
  return (
    <TabsContext.Provider
      value={{ id, ids, setIds, value, setValue, controlled: given !== undefined, orientation }}
    >
      <div data-orientation={orientation} {...props} />
    </TabsContext.Provider>
  );
}

type TabListProps = React.ComponentProps<"div"> & {
  activateOnFocus?: boolean;
  loopFocus?: boolean;
};

function TabList({ activateOnFocus, loopFocus, ref: theirs, ...props }: TabListProps) {
  const { orientation, controlled } = useTabs();
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const all = [...ref.current!.querySelectorAll<HTMLElement>(TABS)];
    // Without a value, or with a disabled tab's, the first tab that can be chosen is.
    if (!controlled && !all.some((one) => one.ariaSelected === "true")) all[0]?.click();
    tabStop(ref.current!, TABS, (all) => all.find((one) => one.ariaSelected === "true"));
  });
  function focus(event: React.FocusEvent) {
    if (activateOnFocus) (event.target as HTMLElement).click();
  }
  return (
    <div
      ref={useRefs(ref, theirs)}
      role="tablist"
      aria-orientation={orientation}
      data-orientation={orientation}
      {...merge(
        {
          onFocus: focus,
          onKeyDown: (event) => rove(event, TABS, { orientation, loop: loopFocus }),
        },
        props,
      )}
    />
  );
}

type TabProps = Omit<React.ComponentProps<"button">, "value"> & { value: Value };

function Tab({ value, ...props }: TabProps) {
  const tabs = useTab(value, "tab", props.id);
  function choose() {
    if (!tabs.active) tabs.setValue(value);
  }
  return (
    <button
      type="button"
      role="tab"
      id={tabs.tab}
      aria-selected={tabs.active}
      aria-controls={tabs.active ? tabs.panel : undefined}
      data-active={tabs.active ? "" : undefined}
      data-orientation={tabs.orientation}
      data-disabled={props.disabled ? "" : undefined}
      {...merge({ onClick: choose }, props)}
    />
  );
}

type TabPanelProps = React.ComponentProps<"div"> & { value: Value; keepMounted?: boolean };

function TabPanel({ value, keepMounted = false, ...props }: TabPanelProps) {
  const tabs = useTab(value, "panel", props.id);
  if (!tabs.active && !keepMounted) return null;
  return (
    <div
      role="tabpanel"
      id={tabs.panel}
      aria-labelledby={tabs.tab}
      tabIndex={tabs.active ? 0 : -1}
      hidden={!tabs.active}
      data-orientation={tabs.orientation}
      data-hidden={tabs.active ? undefined : ""}
      {...props}
    />
  );
}

export {
  Tab,
  TabList,
  TabPanel,
  TabsRoot,
  type TabListProps,
  type TabPanelProps,
  type TabProps,
  type TabsProps,
};
