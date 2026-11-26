import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "./lib/cn";
import {
  Tab,
  TabList,
  TabPanel,
  TabsRoot,
  type TabListProps,
  type TabPanelProps,
  type TabProps,
  type TabsProps,
} from "./tabs-client";

function Tabs({ className, ...props }: TabsProps) {
  return (
    <TabsRoot
      data-slot="tabs"
      className={cn("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit rounded-lg group-data-[orientation=vertical]/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "bg-muted p-1",
        line: "gap-1",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function TabsList({
  className,
  variant = "default",
  ...props
}: TabListProps & VariantProps<typeof tabsListVariants>) {
  return (
    <TabList
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: TabProps) {
  return (
    <Tab
      data-slot="tabs-trigger"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-3 py-1 whitespace-nowrap group-data-[orientation=vertical]/tabs:justify-start group-data-[variant=default]/tabs-list:data-active:bg-background group-data-[variant=line]/tabs-list:data-active:underline data-disabled:opacity-50 [&_svg:not([class*=size-])]:size-4",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabPanelProps) {
  return <TabPanel data-slot="tabs-content" className={cn("flex-1", className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
