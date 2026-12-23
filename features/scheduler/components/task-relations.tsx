import { useId } from "react";
import { Icon } from "@/components/ui/icon";
import { workshopLabels } from "../data/tasks";
import { number } from "../lib/schedule";
import type { ScheduledTask } from "../types";
import { StatusBadge } from "./status-badge";

interface Props {
  task: ScheduledTask;
  tasks: ScheduledTask[];
  relation: "prerequisite" | "dependent";
  onSelect: (id: number) => void;
}

export function TaskRelations({ task, tasks, relation, onSelect }: Props) {
  const titleId = useId();
  const before = relation === "prerequisite";

  return (
    <section className="border-t border-line pt-5" aria-labelledby={titleId}>
      <h3 id={titleId} className="flex items-center gap-2 text-sm font-medium">
        <Icon
          name={before ? "up" : "down"}
          size={16}
          className="text-accent-foreground"
        />
        {before
          ? "پیش‌نیازها · قبل از این وظیفه"
          : "وظایف وابسته · بعد از این وظیفه"}
        <span className="rounded-lg bg-control px-2 py-1 text-[13px] text-faint">
          {number.format(tasks.length)}
        </span>
      </h3>
      <p className="mt-2 text-[13px] leading-7 text-muted">
        {tasks.length
          ? before
            ? `«${task.label}» باید بعد از تمام وظایف زیر در برنامه قرار بگیرد.`
            : `وظایف زیر برای شروع به تکمیل «${task.label}» نیاز دارند و باید بعد از آن قرار بگیرند.`
          : before
            ? "این وظیفه مستقل است و پیش‌نیازی ندارد."
            : "هیچ وظیفه‌ای مستقیماً به تکمیل این وظیفه وابسته نیست."}
      </p>
      {tasks.length > 0 && (
        <ul className="mt-3 space-y-2">
          {tasks.map((related) => (
            <li key={related.id}>
              <button
                type="button"
                className="group w-full rounded-[14px] border border-line-strong bg-control p-3 text-start transition-colors hover:border-accent-foreground"
                onClick={() => onSelect(related.id)}
                aria-label={`مشاهده جزئیات ${related.label}، شناسه ${related.id}`}
              >
                <span className="flex flex-wrap items-start justify-between gap-2">
                  <span className="min-w-0">
                    <strong className="block text-sm font-medium group-hover:text-accent-foreground">
                      {related.label}
                    </strong>
                    <span className="mt-1 block text-[12px] text-muted">
                      <bdi dir="ltr">#{related.id} · {related.title}</bdi>
                    </span>
                  </span>
                  <StatusBadge status={related.status} />
                </span>
                <span className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[12px]">
                  <span className="text-muted">
                    کارگاه {workshopLabels[related.workshop]} ·{" "}
                    {number.format(related.duration)} ساعت
                  </span>
                  <span className="inline-flex items-center gap-1 text-accent-foreground">
                    مشاهده جزئیات
                    <Icon name="arrow" size={14} />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
