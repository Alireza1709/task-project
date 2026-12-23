import { Icon } from "@/components/ui/icon";
import { hours, number } from "../lib/schedule";
import type { ScheduledTask, TaskStatus } from "../types";

const segmentTones: Record<TaskStatus, string> = {
  Completed: "bg-emerald-500/25 text-success",
  Ready: "bg-accent/30 text-accent-foreground",
  Waiting: "bg-slate-400/20 text-muted",
};

export function ScheduleTimeline({
  tasks,
  totalDuration,
  onSelect,
}: {
  tasks: ScheduledTask[];
  totalDuration: number;
  onSelect: (id: number) => void;
}) {
  return (
    <section
      className="glass mt-[22px] p-4 min-[761px]:p-5"
      id="timeline"
      aria-labelledby="timeline-title"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2
          id="timeline-title"
          className="flex items-center gap-2 text-base font-medium"
        >
          <Icon name="chart" size={18} />
          نمای زمانی برنامه
        </h2>
        <span className="flex items-center gap-2 whitespace-nowrap text-[13px] text-muted">
          <Icon name="clock" size={15} />
          {number.format(totalDuration)} ساعت
        </span>
      </div>
      <div
        className="overflow-x-auto px-0.5 pt-1 pb-4 [scrollbar-width:thin]"
        dir="ltr"
        tabIndex={0}
        role="region"
        aria-label="نمودار زمان‌بندی نسبی"
      >
        <div className="min-w-[960px]">
          <div className="mb-3 flex justify-between text-[13px] text-faint">
            {Array.from({ length: 7 }, (_, index) => (
              <span key={index}>
                {number.format((index * totalDuration) / 6)}
                <small className="ms-1 text-[13px] opacity-60">h</small>
              </span>
            ))}
          </div>
          <div className="relative h-16 rounded-lg bg-[repeating-linear-gradient(to_right,var(--line)_0_1px,transparent_1px_16.6667%)]">
            {tasks.map((task) => (
              <button
                key={task.id}
                className={`timeline-segment absolute top-0 flex h-16 min-w-0 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-lg border-2 border-transparent bg-clip-padding text-[13px] transition-[filter] hover:brightness-125 ${segmentTones[task.status]}`}
                style={{
                  left: `${(task.start / totalDuration) * 100}%`,
                  width: `${(task.duration / totalDuration) * 100}%`,
                }}
                onClick={() => onSelect(task.id)}
                title={`#${task.id} · ${task.label} · ${hours(task.start)} تا ${number.format(task.end)}`}
                aria-label={`${task.title}، ${hours(task.start)} تا ${number.format(task.end)}`}
              >
                <strong className="font-medium">
                  {task.duration > 1
                    ? `#${task.id}`
                    : `${number.format(task.duration)}h`}
                </strong>
                {task.duration > 1 && (
                  <small className="text-[13px] opacity-70">
                    {number.format(task.duration)}h
                  </small>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 text-[13px] text-muted">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5">
            <i className="size-1.5 rounded-sm bg-emerald-500" />
            تکمیل‌شده
          </span>
          <span className="flex items-center gap-1.5">
            <i className="size-1.5 rounded-sm bg-accent" />
            آماده شروع
          </span>
          <span className="flex items-center gap-1.5">
            <i className="size-1.5 rounded-sm bg-slate-400" />
            در انتظار
          </span>
        </div>
        <p>مبدأ: ساعت صفر</p>
      </div>
    </section>
  );
}
