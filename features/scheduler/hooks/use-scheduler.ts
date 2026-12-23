"use client";

import { useEffect, useMemo, useReducer } from "react";
import { initialOrder } from "../data/tasks";
import {
  calculateSchedule,
  filterSchedule,
  validateOrder,
} from "../lib/schedule";
import {
  hasActiveFilters,
  initialState,
  schedulerReducer,
} from "../lib/scheduler-state";

const storageKey = "production-schedule:v1";

export function useScheduler() {
  const [state, dispatch] = useReducer(schedulerReducer, initialState);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === null) {
        dispatch({
          type: "restore",
          order: [...initialOrder],
          storageAvailable: true,
        });
        return;
      }
      let candidate: unknown;
      try {
        candidate = JSON.parse(saved);
      } catch {
        candidate = null;
      }
      if (
        Array.isArray(candidate) &&
        candidate.every((id): id is number => typeof id === "number") &&
        validateOrder(candidate).valid
      ) {
        dispatch({ type: "restore", order: candidate, storageAvailable: true });
      } else {
        dispatch({
          type: "restore",
          order: [...initialOrder],
          storageAvailable: true,
          feedback: {
            tone: "info",
            message: "برنامه ذخیره‌شده معتبر نبود؛ ترتیب اولیه بازیابی شد.",
          },
        });
      }
    } catch {
      dispatch({
        type: "restore",
        order: [...initialOrder],
        storageAvailable: false,
      });
    }
  }, []);

  useEffect(() => {
    if (!state.hydrated || !state.storageAvailable) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(state.order));
    } catch {
      dispatch({ type: "storage-unavailable" });
    }
  }, [state.order, state.hydrated, state.storageAvailable]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey)
        return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.closest("input,textarea,select,dialog[open]") ||
          target.isContentEditable)
      )
        return;
      event.preventDefault();
      document.getElementById("task-search")?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const schedule = useMemo(() => calculateSchedule(state.order), [state.order]);
  const visibleTasks = useMemo(
    () => filterSchedule(schedule, state.filters),
    [schedule, state.filters],
  );
  const filtered = hasActiveFilters(state.filters);

  return {
    state,
    dispatch,
    schedule,
    visibleTasks,
    filtered,
    totalDuration: schedule.at(-1)?.end ?? 0,
  };
}
