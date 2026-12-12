"use client";

import * as React from "react";

import { useWatched } from "./lib/shared";

/** The dialog or popover around a part. What opens in it has to be inside it. */
export const PopupContainer = React.createContext<React.RefObject<HTMLElement | null> | undefined>(
  undefined,
);

let modals: HTMLElement[] = [];
const watchers = new Set<() => void>();

function setModals(next: HTMLElement[]) {
  modals = next;
  watchers.forEach((changed) => changed());
}

/** Says that a dialog has the page, until what it returns is called. */
export function blockPage(dialog: HTMLElement) {
  setModals([...modals, dialog]);
  return () => setModals(modals.filter((one) => one !== dialog));
}

function watchModals(changed: () => void) {
  watchers.add(changed);
  return () => {
    watchers.delete(changed);
  };
}

const topModal = () => modals.at(-1);

/** The dialog that has the page. What's outside it can't be used. */
export function useTopModal() {
  return useWatched(watchModals, topModal, topModal());
}

function show(element: HTMLElement | null) {
  element?.showPopover();
}

/**
 * Above everything, so that nothing around it cuts it off or moves it. Made as a part renders:
 * one made as the file loads could come before preact/compat, and Base UI wouldn't take it.
 */
export const layer = () => (
  <div ref={show} popover="manual" className="popup inset-auto overflow-visible bg-transparent" />
);
