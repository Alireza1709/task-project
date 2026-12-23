"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Modifier,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { taskById } from "../data/tasks";
import type { ScheduledTask } from "../types";
import { TaskRow } from "./task-row";

const restrictToVertical: Modifier = ({ transform }) => ({
  ...transform,
  x: 0,
});

interface Props {
  tasks: ScheduledTask[];
  disabled: boolean;
  onMove: (activeId: number, overId: number) => void;
  onSelect: (id: number) => void;
  onClear: () => void;
}

export function ScheduleTable({
  tasks,
  disabled,
  onMove,
  onSelect,
  onClear,
}: Props) {
  const [activeId, setActiveId] = useState<number | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  return (
    <DndContext
      id="production-schedule"
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVertical]}
      onDragStart={({ active }) => setActiveId(Number(active.id))}
      onDragCancel={() => setActiveId(null)}
      onDragEnd={({ active, over }) => {
        setActiveId(null);
        if (over && !disabled) onMove(Number(active.id), Number(over.id));
      }}
      accessibility={{
        screenReaderInstructions: {
          draggable:
            "برای برداشتن وظیفه Space بزنید. با کلیدهای بالا و پایین جابه‌جا شوید. برای رها کردن دوباره Space و برای لغو Escape بزنید.",
        },
        announcements: {
          onDragStart: ({ active }) => `وظیفه ${active.id} برداشته شد.`,
          onDragOver: ({ over }) =>
            over ? `موقعیت وظیفه ${over.id}.` : "خارج از فهرست.",
          onDragEnd: ({ active, over }) =>
            over && active.id !== over.id
              ? "جابه‌جایی برای بررسی وابستگی‌ها ارسال شد."
              : "ترتیب تغییر نکرد.",
          onDragCancel: () => "جابه‌جایی لغو شد.",
        },
      }}
    >
      <div
        className="w-full min-w-0 overflow-x-auto [scrollbar-width:thin]"
        tabIndex={0}
        role="region"
        aria-label="جدول وظایف تولید؛ در صفحه کوچک به‌صورت افقی پیمایش کنید"
      >
        <table className="w-full min-w-[1120px] border-collapse whitespace-nowrap text-start text-[13px]">
          <caption className="sr-only">
            وظایف به ترتیب اجرای برنامه؛ زمان‌ها نسبت به ساعت صفر محاسبه
            شده‌اند.
          </caption>
          <thead className="border-y border-line bg-foreground/[.01] text-[13px] text-faint [&_th]:px-3 [&_th]:py-3 [&_th]:text-start [&_th]:font-medium">
            <tr>
              <th scope="col">ترتیب</th>
              <th scope="col">وظیفه</th>
              <th scope="col">کارگاه</th>
              <th scope="col">مدت تخمینی</th>
              <th scope="col">وضعیت</th>
              <th scope="col">پیش‌نیازها</th>
              <th scope="col">شروع و پایان</th>
              <th scope="col">
                <span className="sr-only">جزئیات</span>
              </th>
            </tr>
          </thead>
          <SortableContext
            items={tasks.map((task) => task.id)}
            strategy={verticalListSortingStrategy}
          >
            <tbody>
              {tasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  disabled={disabled}
                  onSelect={onSelect}
                />
              ))}
            </tbody>
          </SortableContext>
        </table>
      </div>
      {!tasks.length && (
        <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
          <span className="grid size-14 place-items-center rounded-[20px] bg-control text-faint">
            <Icon name="search" size={26} />
          </span>
          <h3 className="text-sm font-medium">وظیفه‌ای پیدا نشد</h3>
          <p className="text-[13px] text-muted">
            کارگاه، وضعیت یا عبارت جست‌وجو را تغییر دهید.
          </p>
          <Button onClick={onClear}>پاک کردن فیلترها</Button>
        </div>
      )}
      {typeof document !== "undefined" &&
        // Backdrop filters create containing blocks for fixed overlays.
        createPortal(
          <DragOverlay dropAnimation={null}>
            {activeId !== null ? (
              <div className="flex cursor-grabbing items-center gap-3 rounded-2xl border border-accent-foreground/50 bg-raised p-5 text-[13px] text-foreground shadow-[0_10px_40px_#0005]">
                <Icon name="grip" />
                <strong className="font-medium">
                  {taskById.get(activeId)?.label}
                </strong>
                <span className="text-accent-foreground" dir="ltr">
                  #{activeId}
                </span>
              </div>
            ) : null}
          </DragOverlay>,
          document.body,
        )}
    </DndContext>
  );
}
