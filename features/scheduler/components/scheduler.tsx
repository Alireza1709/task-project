"use client";

import { Button, IconButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { useScheduler } from "../hooks/use-scheduler";
import { number } from "../lib/schedule";
import { ScheduleFilters } from "./schedule-filters";
import { ScheduleSummary } from "./schedule-summary";
import { ScheduleTable } from "./schedule-table";
import { ScheduleTimeline } from "./schedule-timeline";
import { TaskDetails } from "./task-details";

export function Scheduler() {
  const { state, dispatch, schedule, visibleTasks, filtered, totalDuration } =
    useScheduler();
  const selectTask = (id: number) => dispatch({ type: "select", id });
  const clearFilters = () => dispatch({ type: "clear-filters" });

  return (
    <div id="schedule" className="min-w-0">
      <div className="mb-6 flex min-h-[68px] flex-wrap items-start justify-between gap-5">
        <div>
          <h1 className="mb-2 text-[29px] leading-tight font-medium min-[761px]:text-[38px]">
            برنامه‌ریزی تولید
          </h1>
          <p className="text-[13px] leading-7 text-muted">
            ترتیب اجرای وظایف و زمان‌بندی کارگاه‌ها
          </p>
        </div>
        <div className="flex w-full shrink-0 gap-2 min-[761px]:w-auto">
          <Button
            className="flex-1 min-[761px]:flex-none"
            onClick={() => dispatch({ type: "undo" })}
            disabled={!state.previousOrder || filtered || !state.hydrated}
            title={
              filtered
                ? "ابتدا فیلترها را پاک کنید"
                : "بازگرداندن آخرین جابه‌جایی"
            }
          >
            <Icon name="undo" size={16} />
            برگشت تغییر
          </Button>
          <Button
            className="flex-1 min-[761px]:flex-none"
            variant="primary"
            onClick={() => dispatch({ type: "reset" })}
            disabled={!state.hydrated}
          >
            <Icon name="reset" size={16} />
            بازنشانی برنامه
          </Button>
        </div>
      </div>
      <ScheduleSummary totalDuration={totalDuration} />
      <section
        className="glass p-4 pb-0 min-[761px]:p-5 min-[761px]:pb-0"
        aria-labelledby="schedule-title"
        aria-busy={!state.hydrated}
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2
            id="schedule-title"
            className="flex items-center gap-2 text-base font-medium"
          >
            برنامه اجرای وظایف
            <span className="rounded-lg bg-accent/10 px-2 py-1 text-[13px] text-accent-foreground">
              {number.format(schedule.length)}
            </span>
          </h2>
          <span className="flex items-center gap-1.5 whitespace-nowrap text-[13px] text-success">
            <Icon name="circleCheck" size={15} />
            ترتیب معتبر
          </span>
        </div>
        <ScheduleFilters
          filters={state.filters}
          onChange={(filters) => dispatch({ type: "filter", filters })}
          onClear={clearFilters}
          filtered={filtered}
          count={visibleTasks.length}
        />
        <ScheduleTable
          tasks={visibleTasks}
          disabled={filtered || !state.hydrated}
          onMove={(activeId, overId) =>
            dispatch({ type: "move", activeId, overId })
          }
          onSelect={selectTask}
          onClear={clearFilters}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-4 text-[13px] text-muted">
          <span className="storage-state flex items-center gap-2" role="status">
            <i
              className={`size-[7px] rounded-full ${state.storageAvailable ? "bg-[#40d47b]" : "bg-warning"}`}
            />
            {!state.hydrated
              ? "بازیابی برنامه..."
              : state.storageAvailable
                ? "ذخیره خودکار"
                : "ذخیره محلی در دسترس نیست؛ فقط این جلسه"}
          </span>
          <span>
            {number.format(visibleTasks.length)} از{" "}
            {number.format(schedule.length)} وظیفه
          </span>
        </div>
      </section>
      <ScheduleTimeline
        tasks={visibleTasks}
        totalDuration={totalDuration}
        onSelect={selectTask}
      />
      <div
        className="fixed top-4 right-4 z-[110] w-[min(520px,calc(100vw-32px))] min-[761px]:top-6 min-[761px]:right-6"
        aria-live="polite"
        aria-atomic="true"
      >
        {state.feedback && (
          <div
            className={`feedback flex items-start gap-3 rounded-2xl border bg-raised p-4 text-[13px] leading-7 text-foreground shadow-[0_16px_70px_#0005] ${state.feedback.tone === "error" ? "feedback-error border-danger/45" : state.feedback.tone === "success" ? "feedback-success border-line-strong" : "feedback-info border-line-strong"}`}
            role={state.feedback.tone === "error" ? "alert" : "status"}
          >
            <Icon
              name={
                state.feedback.tone === "error"
                  ? "alert"
                  : state.feedback.tone === "success"
                    ? "circleCheck"
                    : "help"
              }
              size={20}
              className={`mt-1 ${state.feedback.tone === "error" ? "text-danger" : state.feedback.tone === "success" ? "text-success" : "text-accent-foreground"}`}
            />
            <p className="flex-1">{state.feedback.message}</p>
            <IconButton
              onClick={() => dispatch({ type: "dismiss" })}
              aria-label="بستن پیام"
            >
              <Icon name="close" size={16} />
            </IconButton>
          </div>
        )}
      </div>
      <TaskDetails
        task={schedule.find((task) => task.id === state.selectedId)}
        schedule={schedule}
        onSelect={selectTask}
        onClose={() => dispatch({ type: "select", id: null })}
      />
    </div>
  );
}
