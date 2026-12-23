export type TaskStatus = "Completed" | "Ready" | "Waiting";
export type Workshop =
  | "Design"
  | "Material"
  | "Production"
  | "Quality"
  | "Finishing"
  | "Packaging"
  | "Maintenance";

export interface Task {
  readonly id: number;
  readonly title: string;
  readonly label: string;
  readonly description: string;
  readonly workshop: Workshop;
  readonly duration: number;
  readonly status: TaskStatus;
  readonly dependencyIds: readonly number[];
}

export interface ScheduledTask extends Task {
  readonly position: number;
  readonly start: number;
  readonly end: number;
}

export interface TaskFilters {
  workshop: Workshop | "all";
  status: TaskStatus | "all";
  query: string;
}

export interface Feedback {
  tone: "success" | "error" | "info";
  message: string;
}
