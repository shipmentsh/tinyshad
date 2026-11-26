import * as icons from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type HugeiconsIconProps } from "@hugeicons/react";

const icon = (svg: HugeiconsIconProps["icon"]) =>
  function Icon(props: Omit<HugeiconsIconProps, "icon">) {
    return <HugeiconsIcon icon={svg} {...props} />;
  };

export const ArrowDownIcon = icon(icons.ArrowDown02Icon);
export const CheckIcon = icon(icons.Tick02Icon);
export const ChevronDownIcon = icon(icons.ArrowDown01Icon);
export const ChevronLeftIcon = icon(icons.ArrowLeftIcon);
export const ChevronRightIcon = icon(icons.ArrowRightIcon);
export const ChevronUpIcon = icon(icons.ArrowUp01Icon);
export const CircleCheckIcon = icon(icons.CheckmarkCircle02Icon);
export const CopyIcon = icon(icons.Copy01Icon);
export const EllipsisIcon = icon(icons.MoreHorizontalCircle01Icon);
export const InfoIcon = icon(icons.InformationCircleIcon);
export const LoaderIcon = icon(icons.Loading03Icon);
export const MinusIcon = icon(icons.MinusSignIcon);
export const OctagonXIcon = icon(icons.MultiplicationSignCircleIcon);
export const PanelLeftIcon = icon(icons.SidebarLeftIcon);
export const SearchIcon = icon(icons.SearchIcon);
export const TriangleAlertIcon = icon(icons.Alert02Icon);
export const XIcon = icon(icons.Cancel01Icon);
