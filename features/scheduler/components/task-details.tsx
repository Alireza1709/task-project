import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Icon } from "@/components/ui/icon";
import { workshopLabels } from "../data/tasks";
import { hours, number } from "../lib/schedule";
import type { ScheduledTask } from "../types";
import { StatusBadge } from "./status-badge";
import { TaskRelations } from "./task-relations";

interface Props {
  task: ScheduledTask | undefined;
  schedule: ScheduledTask[];
  onClose: () => void;
  onSelect: (id: number) => void;
}

export function TaskDetails({ task, schedule, onClose, onSelect }: Props) {
  const [history, setHistory] = useState<number[]>([]);
  const previousTask = schedule.find((item) => item.id === history.at(-1));
  const dependencies = task
    ? schedule.filter((item) => task.dependencyIds.includes(item.id))
    : [];
  const dependents = task
    ? schedule.filter((item) => item.dependencyIds.includes(task.id))
    : [];

  function close() {
    setHistory([]);
    onClose();
  }

  function select(id: number) {
    if (!task || id === task.id) return;
    setHistory((previous) => [...previous, task.id]);
    onSelect(id);
  }

  function goBack() {
    if (!previousTask) return;
    setHistory((previous) => previous.slice(0, -1));
    onSelect(previousTask.id);
  }

  return (
    <Dialog
      open={Boolean(task)}
      onClose={close}
      title="جزئیات وظیفه"
      contentKey={task?.id}
      footer={
        <div className="flex flex-col gap-3">
          {previousTask && (
            <button
              type="button"
              className="flex min-h-10 items-center justify-center gap-2 text-[13px] leading-6 text-accent-foreground"
              onClick={goBack}
            >
              <Icon name="undo" size={16} />
              بازگشت به «{previousTask.label}»
            </button>
          )}
          <Button variant="primary" className="w-full" onClick={close}>
            بستن جزئیات و بازگشت به برنامه
            <Icon name="arrow" size={16} />
          </Button>
        </div>
      }
    >
      {task && (
        <div className="space-y-5">
          <section aria-label="مشخصات وظیفه">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="mb-1.5 text-[12px] text-faint">
                  شناسه وظیفه <bdi dir="ltr">#{task.id}</bdi>
                </p>
                <h3 className="text-xl font-medium" aria-live="polite">
                  {task.label}
                </h3>
                <p className="mt-1 text-[13px] text-muted">
                  <bdi dir="ltr">{task.title}</bdi>
                </p>
              </div>
              <StatusBadge status={task.status} />
            </div>
            <p className="mt-3 text-[13px] leading-7 text-muted">
              {task.description}
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl border border-line bg-control p-4 text-[13px] [&_dt]:mb-2 [&_dt]:text-faint">
              <div>
                <dt>کارگاه مسئول</dt>
                <dd>{workshopLabels[task.workshop]}</dd>
              </div>
              <div>
                <dt>مدت اجرای تخمینی</dt>
                <dd>{number.format(task.duration)} ساعت</dd>
              </div>
              <div>
                <dt>شروع تخمینی</dt>
                <dd>{hours(task.start)}</dd>
              </div>
              <div>
                <dt>پایان تخمینی</dt>
                <dd>{hours(task.end)}</dd>
              </div>
            </dl>
            <p className="mt-3 text-[12px] leading-6 text-muted">
              جایگاه {number.format(task.position)} از{" "}
              {number.format(schedule.length)} در برنامه؛ زمان‌ها از آغاز برنامه
              (ساعت صفر) محاسبه می‌شوند.
            </p>
          </section>
          <TaskRelations
            task={task}
            tasks={dependencies}
            relation="prerequisite"
            onSelect={select}
          />
          <TaskRelations
            task={task}
            tasks={dependents}
            relation="dependent"
            onSelect={select}
          />
        </div>
      )}
    </Dialog>
  );
}
