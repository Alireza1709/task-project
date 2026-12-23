import type { Task, TaskStatus, Workshop } from "../types";

export const tasks: readonly Task[] = [
  {
    id: 101,
    title: "Design Review",
    label: "بازبینی طراحی",
    description: "بررسی طراحی پیش از آماده‌سازی مواد و شروع مراحل تولید.",
    workshop: "Design",
    duration: 3,
    status: "Completed",
    dependencyIds: [],
  },
  {
    id: 102,
    title: "Material Preparation",
    label: "آماده‌سازی مواد",
    description: "آماده کردن مواد اولیه مورد نیاز برای برش‌کاری.",
    workshop: "Material",
    duration: 5,
    status: "Completed",
    dependencyIds: [101],
  },
  {
    id: 103,
    title: "Cutting",
    label: "برش‌کاری",
    description: "برش مواد اولیه برای آماده شدن قطعات مورد نیاز مونتاژ.",
    workshop: "Production",
    duration: 4,
    status: "Ready",
    dependencyIds: [102],
  },
  {
    id: 104,
    title: "Machine Setup",
    label: "آماده‌سازی دستگاه",
    description: "تنظیم و آماده کردن دستگاه برای انجام عملیات تولید.",
    workshop: "Production",
    duration: 2,
    status: "Ready",
    dependencyIds: [101],
  },
  {
    id: 105,
    title: "Fit-up Assembly",
    label: "مونتاژ اولیه",
    description: "قرار دادن و تنظیم اولیه قطعات در کنار هم، پیش از جوشکاری.",
    workshop: "Production",
    duration: 6,
    status: "Waiting",
    dependencyIds: [103, 104],
  },
  {
    id: 106,
    title: "Welding",
    label: "جوشکاری",
    description: "اتصال قطعات مونتاژشده با عملیات جوشکاری.",
    workshop: "Production",
    duration: 8,
    status: "Waiting",
    dependencyIds: [105],
  },
  {
    id: 107,
    title: "Quality Control",
    label: "کنترل کیفیت",
    description: "بررسی کیفیت قطعات پس از جوشکاری و پیش از پرداخت سطح.",
    workshop: "Quality",
    duration: 2,
    status: "Waiting",
    dependencyIds: [106],
  },
  {
    id: 108,
    title: "Surface Treatment",
    label: "پرداخت سطح",
    description: "آماده‌سازی و پرداخت سطح قطعات پس از کنترل کیفیت.",
    workshop: "Finishing",
    duration: 3,
    status: "Waiting",
    dependencyIds: [107],
  },
  {
    id: 109,
    title: "Final Packaging",
    label: "بسته‌بندی نهایی",
    description: "بسته‌بندی محصول پس از پایان پرداخت سطح.",
    workshop: "Packaging",
    duration: 2,
    status: "Waiting",
    dependencyIds: [108],
  },
  {
    id: 110,
    title: "Maintenance Check",
    label: "بازرسی نگهداری",
    description: "بررسی وضعیت نگهداری تجهیزات؛ این وظیفه پیش‌نیازی ندارد.",
    workshop: "Maintenance",
    duration: 1,
    status: "Ready",
    dependencyIds: [],
  },
];

export const initialOrder = tasks.map(({ id }) => id);
export const taskById = new Map(tasks.map((task) => [task.id, task]));

export const workshopLabels: Record<Workshop, string> = {
  Design: "طراحی",
  Material: "مواد اولیه",
  Production: "تولید",
  Quality: "کنترل کیفیت",
  Finishing: "پرداخت",
  Packaging: "بسته‌بندی",
  Maintenance: "نگهداری",
};

export const statusLabels: Record<TaskStatus, string> = {
  Completed: "تکمیل‌شده",
  Ready: "آماده شروع",
  Waiting: "در انتظار",
};

export const workshops = Object.keys(workshopLabels) as Workshop[];
export const statuses = Object.keys(statusLabels) as TaskStatus[];
