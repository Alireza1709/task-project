import { statusLabels } from "../data/tasks";
import type { TaskStatus } from "../types";

const tones: Record<TaskStatus, string> = {
  Completed: "border-[#27c27e1a] bg-[#27c27e0d] text-success",
  Ready: "border-[#0a84ff1f] bg-[#0a84ff0f] text-accent-foreground",
  Waiting: "border-[#eea73a1a] bg-[#eea73a0d] text-warning",
};

export function StatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[13px] ${tones[status]}`}
      title={status}
    >
      <i className="size-[5px] rounded-full bg-current" />
      {statusLabels[status]}
    </span>
  );
}
