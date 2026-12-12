"use client";

import * as React from "react";

import { blockPage, PopupContainer } from "./layer";
import type { TriggerProps } from "./lib/button-variants";
import { first, merge } from "./lib/merge";
import { entered, shut } from "./lib/motion";
import { focus, its, useLatest, useMark, useName, useRefs, useValue } from "./lib/shared";

export const hydrate = "use";

type PopupProps = {
  children?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpenChangeComplete?: (open: boolean) => void;
};

type Focus = React.RefObject<HTMLElement | null>;

function usePopupState({ open: given, defaultOpen = false, ...props }: PopupProps) {
  const name = useName();
  const ref = React.useRef<HTMLElement>(null);
  const [id = name, setId] = React.useState<string>();
  const [open, setOpen] = useValue(given, defaultOpen, props.onOpenChange);
  const [toggles, countToggle] = React.useReducer((count: number) => count + 1, 0);
  const [title, setTitle] = React.useState<string>();
  const [description, setDescription] = React.useState<string>();
  function change(next: boolean) {
    if (next !== open) setOpen(next);
  }
  function changed(next: boolean) {
    change(next);
    countToggle();
    const complete = props.onOpenChangeComplete;
    if (!complete) return;
    if (!next || !ref.current) return complete(next);
    const popup = ref.current;
    void entered(popup).then(() => popup.matches("[open], :popover-open") && complete(true));
  }
  return {
    name,
    id,
    setId,
    ref,
    open,
    change,
    changed,
    toggles,
    controlled: given !== undefined,
    setTitle,
    setDescription,
    labels: { "aria-labelledby": title, "aria-describedby": description },
  };
}

const PopupContext = React.createContext<ReturnType<typeof usePopupState> | null>(null);

/** The popup around this part, whose element is `Element`. */
function usePopup<Element extends HTMLElement = HTMLElement>() {
  const popup = React.useContext(PopupContext);
  if (!popup) throw new Error("This part has to be in a Dialog, AlertDialog, Sheet or Popover.");
  return popup as typeof popup & { ref: React.RefObject<Element | null> };
}

function Popup({ children, ...props }: PopupProps) {
  return <PopupContext.Provider value={usePopupState(props)}>{children}</PopupContext.Provider>;
}

function PopupTitle(props: React.ComponentProps<"h2">) {
  const { name, setTitle } = usePopup();
  const { id = `${name}title` } = props;
  useMark(setTitle, id);
  return <h2 {...props} id={id} />;
}

function PopupDescription(props: React.ComponentProps<"p">) {
  const { name, setDescription } = usePopup();
  const { id = `${name}description` } = props;
  useMark(setDescription, id);
  return <p {...props} id={id} />;
}

const ModalContext = React.createContext({ modal: true, dismiss: true });

type ModalProps = PopupProps & { modal?: boolean; disablePointerDismissal?: boolean };

function Modal({ modal = true, disablePointerDismissal = false, ...props }: ModalProps) {
  return (
    <ModalContext.Provider value={{ modal, dismiss: !disablePointerDismissal }}>
      <Popup {...props} />
    </ModalContext.Provider>
  );
}

function ModalTrigger(props: Omit<TriggerProps, "variant" | "size">) {
  const { id, open, controlled, change } = usePopup();
  const { modal } = React.useContext(ModalContext);
  function show(event: React.MouseEvent<HTMLElement>) {
    focus(event);
    change(true);
  }
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-expanded={open}
      {...(controlled || !modal ? {} : { command: "show-modal", commandfor: id })}
      {...merge({ onClick: show }, props)}
    />
  );
}

function ModalClose(props: Omit<TriggerProps, "variant" | "size">) {
  const { id, ref, controlled, change } = usePopup<HTMLDialogElement>();
  function close(event: React.MouseEvent<HTMLButtonElement>) {
    if (!first(props.onClick, event)) return;
    event.preventDefault();
    change(false);
    if (!controlled) void shut(ref.current!);
  }
  return (
    <button
      type="button"
      {...(controlled ? {} : { command: "close", commandfor: id })}
      {...props}
      onClick={close}
    />
  );
}

/** Whether a press is on a dialog's backdrop: on the dialog, but outside its box. */
function onBackdrop({ target, currentTarget, clientX: x, clientY: y }: React.MouseEvent) {
  const box = currentTarget.getBoundingClientRect();
  const out = x < box.left || x > box.right || y < box.top || y > box.bottom;
  return target === currentTarget && out;
}

type ModalContentProps = React.ComponentProps<"dialog"> & {
  initialFocus?: Focus;
  finalFocus?: Focus;
};

function ModalContent({ initialFocus, finalFocus, ref: theirs, ...props }: ModalContentProps) {
  const { id, setId, open, controlled, change, changed, toggles, labels, ref } =
    usePopup<HTMLDialogElement>();
  const context = React.useContext(ModalContext);
  const { modal } = context;
  const dismiss = context.dismiss && props.closedby !== "closerequest";
  const pressed = React.useRef(false);
  useMark(setId, props.id);
  // The browser can open it before this starts.
  const changing = useLatest(changed);
  React.useLayoutEffect(() => {
    if (ref.current!.open) changing(true);
  }, [ref, changing]);
  function hide(dialog: HTMLDialogElement) {
    change(false);
    if (!controlled) void shut(dialog);
  }
  React.useLayoutEffect(() => {
    const dialog = ref.current!;
    if (open) delete dialog.dataset.endingStyle;
    if (open && !dialog.open) {
      if (modal) dialog.showModal();
      else dialog.show();
    }
    if (!open && controlled) void shut(dialog);
  }, [ref, open, modal, controlled, toggles]);
  React.useLayoutEffect(() => {
    if (open && modal) return blockPage(ref.current!);
  }, [ref, open, modal]);
  const hiding = useLatest(hide);
  // For browsers without closedby, which close only modal ones with Escape.
  React.useEffect(() => {
    if (!open || modal || "closedBy" in HTMLDialogElement.prototype) return;
    function press(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented) hiding(ref.current!);
    }
    function point({ target }: PointerEvent) {
      if (dismiss && !ref.current!.contains(target as Node)) hiding(ref.current!);
    }
    document.addEventListener("keydown", press);
    document.addEventListener("pointerdown", point);
    return () => {
      document.removeEventListener("keydown", press);
      document.removeEventListener("pointerdown", point);
    };
  }, [ref, open, modal, dismiss, hiding]);
  function opened({ newState, currentTarget }: React.ToggleEvent<HTMLDialogElement>) {
    if (newState !== "open" || currentTarget.dataset.endingStyle !== undefined) return;
    changed(true);
    initialFocus?.current?.focus();
  }
  function closed() {
    changed(false);
    finalFocus?.current?.focus();
  }
  function cancel(event: React.SyntheticEvent<HTMLDialogElement>) {
    if (!event.cancelable) return;
    event.preventDefault();
    hide(event.currentTarget);
  }
  function press(event: React.PointerEvent<HTMLDialogElement>) {
    if (first(props.onPointerDown, event)) pressed.current = onBackdrop(event);
  }
  // For browsers without closedby.
  function clicked(event: React.MouseEvent<HTMLDialogElement>) {
    if (!first(props.onClick, event) || !dismiss || "closedBy" in HTMLDialogElement.prototype)
      return;
    if (pressed.current && onBackdrop(event)) hide(event.currentTarget);
  }
  function left({ relatedTarget: to, currentTarget }: React.FocusEvent<HTMLDialogElement>) {
    if (!modal && dismiss && to && !currentTarget.contains(to)) hide(currentTarget);
  }
  return (
    <PopupContainer.Provider value={ref}>
      <dialog
        id={id}
        ref={useRefs(ref, theirs)}
        closedby={dismiss ? "any" : "closerequest"}
        {...labels}
        {...merge(
          {
            onToggle: its(opened),
            onClose: its(closed),
            onCancel: its(cancel),
            onBlur: left,
            className: "popup",
          },
          props,
        )}
        onPointerDown={press}
        onClick={clicked}
      />
    </PopupContainer.Provider>
  );
}

export {
  Modal,
  ModalClose,
  ModalContent,
  ModalTrigger,
  Popup,
  PopupDescription,
  PopupTitle,
  usePopup,
  type Focus,
  type ModalContentProps,
  type PopupProps,
};
