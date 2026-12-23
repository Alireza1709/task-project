"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "./icon";
import { IconButton } from "./button";

export function Dialog({
  open,
  onClose,
  title,
  footer,
  contentKey,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  footer?: ReactNode;
  contentKey?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    contentRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [open, contentKey]);

  return (
    <dialog
      ref={ref}
      className="glass fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[min(660px,calc(100vw-32px))] overflow-hidden bg-raised p-0 text-foreground backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < box.left ||
          event.clientX > box.right ||
          event.clientY < box.top ||
          event.clientY > box.bottom
        )
          onClose();
      }}
    >
      <div className="flex max-h-[calc(100dvh-32px)] flex-col">
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-4 min-[761px]:px-6">
          <h2
            ref={headingRef}
            id={titleId}
            tabIndex={-1}
            className="text-[19px] font-medium focus-visible:outline-none"
          >
            {title}
          </h2>
          <IconButton onClick={onClose} aria-label="بستن">
            <Icon name="close" />
          </IconButton>
        </header>
        <div
          ref={contentRef}
          className="min-h-0 overflow-y-auto overscroll-contain p-5 [scrollbar-width:thin] min-[761px]:p-6"
        >
          {open && children}
        </div>
        {open && footer && (
          <footer className="shrink-0 border-t border-line px-5 py-4 min-[761px]:px-6">
            {footer}
          </footer>
        )}
      </div>
    </dialog>
  );
}
