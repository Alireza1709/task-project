"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { Icon, type IconName } from "./icon";

interface SelectProps<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  icon?: IconName;
}

export function Select<T extends string>({
  label,
  value,
  options,
  onChange,
  icon,
}: SelectProps<T>) {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [present, setPresent] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState<CSSProperties>({});

  const measure = useCallback(() => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(Math.max(rect.width, 190), window.innerWidth - 16);
    const height = Math.min(
      options.length * 42 + 12,
      280,
      window.innerHeight - 32,
    );
    const below = window.innerHeight - rect.bottom - 16;
    const top =
      below >= height || below >= rect.top
        ? rect.bottom + 8
        : Math.max(8, rect.top - height - 8);
    setPosition({
      top,
      left: Math.max(
        8,
        Math.min(rect.right - width, window.innerWidth - width - 8),
      ),
      width,
      maxHeight: Math.min(height, window.innerHeight - top - 8),
    });
  }, [options.length]);

  const close = useCallback((restoreFocus = false) => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    setOpen(false);
    closeTimerRef.current = setTimeout(() => setPresent(false), 180);
    if (restoreFocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  function show() {
    if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    measure();
    setActiveIndex(
      Math.max(
        0,
        options.findIndex((option) => option.value === value),
      ),
    );
    setPresent(true);
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = requestAnimationFrame(() => setOpen(true));
    });
  }

  function choose(index: number) {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    close(true);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Tab") {
      if (present) close();
      return;
    }
    if (event.key === "Escape") {
      if (present) {
        event.preventDefault();
        close(true);
      }
      return;
    }
    if (
      ["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(event.key)
    ) {
      event.preventDefault();
      if (!present) {
        show();
        return;
      }
      if (event.key === "Enter" || event.key === " ") {
        choose(activeIndex);
        return;
      }
      setActiveIndex((index) =>
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? options.length - 1
            : (index + (event.key === "ArrowDown" ? 1 : -1) + options.length) %
              options.length,
      );
    } else if (
      present &&
      event.key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      const index = options.findIndex((option) =>
        option.label.startsWith(event.key),
      );
      if (index >= 0) setActiveIndex(index);
    }
  }

  useEffect(() => {
    if (!present) return;
    function onOutside(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (
        !triggerRef.current?.contains(event.target) &&
        !listRef.current?.contains(event.target)
      )
        close();
    }
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    document.addEventListener("pointerdown", onOutside);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
      document.removeEventListener("pointerdown", onOutside);
    };
  }, [present, measure, close]);

  useEffect(() => {
    if (present)
      listRef.current
        ?.querySelector<HTMLElement>(`[data-option-index="${activeIndex}"]`)
        ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, present]);

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      if (closeTimerRef.current !== null) clearTimeout(closeTimerRef.current);
    },
    [],
  );

  return (
    <div className="min-w-0 flex-1 min-[761px]:flex-none">
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={present ? id : undefined}
        aria-activedescendant={present ? `${id}-${activeIndex}` : undefined}
        onClick={() => (present && open ? close() : show())}
        onKeyDown={onKeyDown}
        className="flex h-10 w-full items-center gap-2 rounded-full border border-line-strong bg-control px-3 text-[13px] transition-colors hover:border-accent-foreground/50 min-[761px]:min-w-40"
      >
        {icon && (
          <Icon
            name={icon}
            size={16}
            className="hidden text-muted min-[761px]:block"
          />
        )}
        <span className="min-w-0 flex-1 truncate text-start">
          {options.find((option) => option.value === value)?.label}
        </span>
        <Icon
          name="down"
          size={14}
          className={`text-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {present &&
        createPortal(
          <div
            ref={listRef}
            id={id}
            role="listbox"
            aria-label={label}
            data-state={open ? "open" : "closed"}
            style={position}
            className={`fixed z-[100] origin-top overflow-y-auto overscroll-contain rounded-2xl border border-line-strong bg-raised p-1.5 text-[13px] text-foreground shadow-[0_16px_50px_#0005] transition-[opacity,transform] duration-[180ms] ease-out ${open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-1 scale-[.98] opacity-0"}`}
          >
            {options.map((option, index) => (
              <button
                key={option.value}
                id={`${id}-${index}`}
                type="button"
                role="option"
                aria-selected={value === option.value}
                tabIndex={-1}
                data-option-index={index}
                onPointerDown={(event) => event.preventDefault()}
                onMouseMove={() => setActiveIndex(index)}
                onClick={() => choose(index)}
                className={`flex min-h-[42px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-start text-[13px] transition-colors duration-150 ${index === activeIndex ? "bg-accent/12 text-accent-foreground" : "text-foreground hover:bg-control"}`}
              >
                <span>{option.label}</span>
                {value === option.value && <Icon name="check" size={15} />}
              </button>
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
}
