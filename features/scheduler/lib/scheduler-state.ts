import { initialOrder, taskById } from "../data/tasks";
import type { Feedback, TaskFilters } from "../types";
import { moveTask, normalizeSearch, validateOrder } from "./schedule";

export const emptyFilters: TaskFilters = {
  workshop: "all",
  status: "all",
  query: "",
};

export interface SchedulerState {
  order: number[];
  previousOrder: number[] | null;
  filters: TaskFilters;
  selectedId: number | null;
  feedback: Feedback | null;
  hydrated: boolean;
  storageAvailable: boolean;
}

export const initialState: SchedulerState = {
  order: [...initialOrder],
  previousOrder: null,
  filters: emptyFilters,
  selectedId: null,
  feedback: null,
  hydrated: false,
  storageAvailable: true,
};

export type SchedulerAction =
  | {
      type: "restore";
      order: number[];
      storageAvailable: boolean;
      feedback?: Feedback;
    }
  | { type: "move"; activeId: number; overId: number }
  | { type: "filter"; filters: Partial<TaskFilters> }
  | { type: "clear-filters" }
  | { type: "select"; id: number | null }
  | { type: "reset" }
  | { type: "undo" }
  | { type: "dismiss" }
  | { type: "storage-unavailable" };

export function hasActiveFilters(filters: TaskFilters) {
  return (
    filters.workshop !== "all" ||
    filters.status !== "all" ||
    normalizeSearch(filters.query) !== ""
  );
}

export function schedulerReducer(
  state: SchedulerState,
  action: SchedulerAction,
): SchedulerState {
  switch (action.type) {
    case "restore":
      return {
        ...state,
        order: action.order,
        hydrated: true,
        storageAvailable: action.storageAvailable,
        feedback: action.feedback ?? null,
      };
    case "move": {
      if (!state.hydrated || hasActiveFilters(state.filters)) {
        return {
          ...state,
          feedback: {
            tone: "info",
            message: "برای تغییر ترتیب، ابتدا فیلترها و جست‌وجو را پاک کنید.",
          },
        };
      }
      if (
        action.activeId === action.overId ||
        !state.order.includes(action.activeId) ||
        !state.order.includes(action.overId)
      )
        return state;
      const next = moveTask(state.order, action.activeId, action.overId);
      const result = validateOrder(next);
      if (!result.valid)
        return {
          ...state,
          feedback: { tone: "error", message: result.message },
        };
      const task = taskById.get(action.activeId);
      return {
        ...state,
        previousOrder: state.order,
        order: next,
        feedback: {
          tone: "success",
          message: `ترتیب «${task?.label}» به‌روزرسانی شد. زمان‌بندی دوباره محاسبه شد.`,
        },
      };
    }
    case "filter":
      return {
        ...state,
        filters: { ...state.filters, ...action.filters },
        feedback: null,
      };
    case "clear-filters":
      return { ...state, filters: emptyFilters, feedback: null };
    case "select":
      return { ...state, selectedId: action.id };
    case "reset":
      return {
        ...state,
        order: [...initialOrder],
        previousOrder: null,
        filters: emptyFilters,
        selectedId: null,
        feedback: {
          tone: "success",
          message: "ترتیب اولیه بازیابی و همه فیلترها پاک شدند.",
        },
      };
    case "undo":
      if (!state.previousOrder || hasActiveFilters(state.filters)) return state;
      return {
        ...state,
        order: state.previousOrder,
        previousOrder: null,
        feedback: {
          tone: "success",
          message: "آخرین تغییر ترتیب برگشت داده شد.",
        },
      };
    case "dismiss":
      return { ...state, feedback: null };
    case "storage-unavailable":
      return { ...state, storageAvailable: false };
  }
}
