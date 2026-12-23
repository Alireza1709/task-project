import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/select";
import {
  statuses,
  statusLabels,
  workshops,
  workshopLabels,
} from "../data/tasks";
import { number } from "../lib/schedule";
import type { TaskFilters } from "../types";

interface Props {
  filters: TaskFilters;
  onChange: (filters: Partial<TaskFilters>) => void;
  onClear: () => void;
  filtered: boolean;
  count: number;
}

export function ScheduleFilters({
  filters,
  onChange,
  onClear,
  filtered,
  count,
}: Props) {
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-2.5">
        <label
          className="flex h-10 min-w-0 basis-full items-center gap-2 rounded-full border border-line-strong bg-control px-3 text-muted focus-within:border-accent-foreground min-[761px]:max-w-[360px] min-[761px]:flex-1 min-[761px]:basis-[230px]"
          htmlFor="task-search"
        >
          <Icon name="search" />
          <input
            className="h-full w-full min-w-0 border-0 bg-transparent text-[13px] text-foreground outline-none"
            id="task-search"
            type="search"
            placeholder="نام یا شناسه وظیفه..."
            aria-label="جست‌وجوی نام یا شناسه وظیفه"
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
          />
        </label>
        <Select<TaskFilters["workshop"]>
          label="کارگاه"
          icon="factory"
          value={filters.workshop}
          onChange={(workshop) => onChange({ workshop })}
          options={[
            { value: "all", label: "همه کارگاه‌ها" },
            ...workshops.map((workshop) => ({
              value: workshop,
              label: workshopLabels[workshop],
            })),
          ]}
        />
        <Select<TaskFilters["status"]>
          label="وضعیت"
          icon="filter"
          value={filters.status}
          onChange={(status) => onChange({ status })}
          options={[
            { value: "all", label: "همه وضعیت‌ها" },
            ...statuses.map((status) => ({
              value: status,
              label: statusLabels[status],
            })),
          ]}
        />
        {filtered && (
          <button
            className="flex items-center gap-1 p-1 text-[13px] text-accent-foreground"
            onClick={onClear}
          >
            <Icon name="close" size={14} />
            پاک کردن فیلترها
          </button>
        )}
        <span
          className="ms-auto whitespace-nowrap text-[13px] text-muted"
          role="status"
        >
          {number.format(count)} وظیفه
        </span>
      </div>
      {filtered && (
        <div
          className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-accent/20 bg-accent/5 px-3 py-2 text-[13px] leading-7 text-muted"
          id="filter-notice"
        >
          <Icon name="help" size={16} className="text-accent-foreground" />
          <p className="min-w-40 flex-1">
            جابه‌جایی با فیلتر فعال غیرفعال است.
          </p>
          <button
            className="whitespace-nowrap p-1 text-[13px] text-accent-foreground"
            onClick={onClear}
          >
            نمایش همه
          </button>
        </div>
      )}
    </>
  );
}
