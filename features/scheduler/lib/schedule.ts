import { initialOrder, taskById } from "../data/tasks";
import type { ScheduledTask, TaskFilters } from "../types";

type Validation = { valid: true } | { valid: false; message: string };

export function validateOrder(order: readonly number[]): Validation {
  if (
    order.length !== initialOrder.length ||
    new Set(order).size !== initialOrder.length
  ) {
    return {
      valid: false,
      message: "فهرست وظایف کامل نیست یا شناسه تکراری دارد.",
    };
  }
  const positions = new Map(order.map((id, index) => [id, index]));
  for (const [index, id] of order.entries()) {
    const task = taskById.get(id);
    if (!task) return { valid: false, message: "شناسه وظیفه معتبر نیست." };
    for (const dependencyId of task.dependencyIds) {
      const position = positions.get(dependencyId);
      if (position === undefined || position >= index) {
        const dependency = taskById.get(dependencyId);
        return {
          valid: false,
          message: `«${task.label}» (#${task.id}) باید بعد از «${dependency?.label ?? dependencyId}» (#${dependencyId}) قرار بگیرد. ترتیب قبلی حفظ شد.`,
        };
      }
    }
  }
  return { valid: true };
}

export function moveTask(
  order: readonly number[],
  activeId: number,
  overId: number,
): number[] {
  const from = order.indexOf(activeId);
  const to = order.indexOf(overId);
  if (from < 0 || to < 0 || from === to) return [...order];
  const next = [...order];
  next.splice(from, 1);
  next.splice(to, 0, activeId);
  return next;
}

export function calculateSchedule(order: readonly number[]): ScheduledTask[] {
  let elapsed = 0;
  return order.map((id, position) => {
    const task = taskById.get(id);
    if (!task) throw new Error(`Unknown task: ${id}`);
    const start = elapsed;
    elapsed += task.duration;
    return { ...task, position: position + 1, start, end: elapsed };
  });
}

export function normalizeSearch(value: string) {
  return value
    .trim()
    .toLocaleLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));
}

export function filterSchedule(
  schedule: readonly ScheduledTask[],
  filters: TaskFilters,
) {
  const query = normalizeSearch(filters.query);
  return schedule.filter(
    (task) =>
      (filters.workshop === "all" || task.workshop === filters.workshop) &&
      (filters.status === "all" || task.status === filters.status) &&
      (!query ||
        normalizeSearch(`${task.id} ${task.title} ${task.label}`).includes(
          query,
        )),
  );
}

export const number = new Intl.NumberFormat("fa-IR");
export const hours = (value: number) => `ساعت ${number.format(value)}`;
