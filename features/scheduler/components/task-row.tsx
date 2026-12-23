"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { IconButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { taskById, workshopLabels } from "../data/tasks";
import { hours, number } from "../lib/schedule";
import type { ScheduledTask } from "../types";
import { StatusBadge } from "./status-badge";

export function TaskRow({
  task,
  disabled,
  onSelect,
}: {
  task: ScheduledTask;
  disabled: boolean;
  onSelect: (id: number) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, disabled });
  return (
    <tr
      ref={setNodeRef}
      className="border-b border-line transition-colors last:border-b-0 hover:bg-control [&>td]:h-[76px] [&>td]:px-3 [&>td]:py-3.5"
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.25 : 1,
      }}
      data-task-id={task.id}
    >
      <td className="whitespace-nowrap">
        <span className="row-position inline-block min-w-[22px] text-[13px] text-faint tabular-nums">
          {number.format(task.position).padStart(2, "۰")}
        </span>
        <button
          ref={setActivatorNodeRef}
          {...attributes}
          {...listeners}
          type="button"
          className="drag-handle inline-flex h-9 w-6 touch-none items-center justify-center rounded-full align-middle text-faint hover:bg-control active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-20 enabled:cursor-grab"
          disabled={disabled}
          aria-label={`جابه‌جایی ${task.title}، شناسه ${task.id}`}
          aria-describedby={disabled ? "filter-notice" : undefined}
        >
          <Icon name="grip" size={16} />
        </button>
      </td>
      <td>
        <button
          className="task-title group flex items-center gap-3 text-start"
          onClick={() => onSelect(task.id)}
          aria-label={`جزئیات ${task.title}`}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-accent/10 bg-accent/5 text-accent-foreground">
            <Icon
              name={
                task.workshop === "Production"
                  ? "factory"
                  : task.workshop === "Quality"
                    ? "circleCheck"
                    : "calendar"
              }
              size={17}
            />
          </span>
          <span>
            <strong className="block text-sm font-medium group-hover:text-accent-foreground">
              {task.label}
            </strong>
            <small
              className="mt-1 block text-start text-[13px] text-muted"
              dir="ltr"
            >
              {task.title}
              <span className="text-faint"> · #{task.id}</span>
            </small>
          </span>
        </button>
      </td>
      <td className="text-[13px] text-muted">
        {workshopLabels[task.workshop]}
      </td>
      <td className="text-sm tabular-nums">
        {number.format(task.duration)}
        <small className="text-[13px] text-faint"> ساعت</small>
      </td>
      <td>
        <StatusBadge status={task.status} />
      </td>
      <td>
        <div className="flex gap-1.5">
          {task.dependencyIds.length ? (
            task.dependencyIds.map((id) => (
              <button
                key={id}
                className="rounded-lg border border-line-strong bg-control px-1.5 py-1 text-[13px] text-muted transition-colors hover:border-accent-foreground hover:text-accent-foreground"
                onClick={() => onSelect(id)}
                title={taskById.get(id)?.label}
                aria-label={`مشاهده پیش‌نیاز ${id}`}
                dir="ltr"
              >
                #{id}
              </button>
            ))
          ) : (
            <span className="flex items-center gap-1 text-[13px] text-faint">
              <Icon name="check" size={13} className="text-success" />
              مستقل
            </span>
          )}
        </div>
      </td>
      <td className="time-cell text-[13px] text-muted tabular-nums">
        <span>{hours(task.start)}</span>
        <Icon
          name="arrow"
          size={13}
          className="mx-1.5 inline-block align-middle opacity-55"
        />
        <span>{hours(task.end)}</span>
      </td>
      <td>
        <IconButton
          onClick={() => onSelect(task.id)}
          aria-label={`مشاهده جزئیات ${task.id}`}
        >
          <Icon name="arrow" size={17} />
        </IconButton>
      </td>
    </tr>
  );
}
