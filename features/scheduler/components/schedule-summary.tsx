import { Icon, type IconName } from "@/components/ui/icon";
import { tasks } from "../data/tasks";
import { number } from "../lib/schedule";

export function ScheduleSummary({ totalDuration }: { totalDuration: number }) {
  const metrics: {
    label: string;
    value: number;
    unit: string;
    icon: IconName;
  }[] = [
    { label: "کل وظایف", value: tasks.length, unit: "وظیفه", icon: "calendar" },
    {
      label: "زمان کل برنامه",
      value: totalDuration,
      unit: "ساعت",
      icon: "clock",
    },
    {
      label: "تکمیل‌شده",
      value: tasks.filter((task) => task.status === "Completed").length,
      unit: "وظیفه",
      icon: "circleCheck",
    },
    {
      label: "آماده شروع",
      value: tasks.filter((task) => task.status === "Ready").length,
      unit: "وظیفه",
      icon: "play",
    },
  ];
  return (
    <section
      className="mb-[22px] grid grid-cols-2 gap-3 min-[1100px]:grid-cols-4 min-[1380px]:gap-[18px]"
      aria-label="خلاصه برنامه"
    >
      {metrics.map((metric, index) => (
        <div
          className={`glass flex min-h-32 min-w-0 flex-col items-start gap-4 overflow-hidden p-4 min-[761px]:p-5 ${index === 0 ? "bg-blue-500/15" : ""}`}
          key={metric.label}
        >
          <span className="flex items-center gap-2 text-[13px] text-muted">
            <Icon name={metric.icon} size={17} />
            {metric.label}
          </span>
          <p className="flex items-baseline gap-2">
            <strong className="text-[30px] leading-tight font-medium tabular-nums">
              {number.format(metric.value)}
            </strong>
            <span className="text-[13px] text-muted">{metric.unit}</span>
          </p>
          <span
            className="pointer-events-none absolute top-9 left-4 -rotate-15 opacity-[.055]"
            aria-hidden="true"
          >
            <Icon name={metric.icon} size={68} />
          </span>
        </div>
      ))}
    </section>
  );
}
