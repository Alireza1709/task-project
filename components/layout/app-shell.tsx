"use client";

import { useState, type ReactNode } from "react";
import { Dialog } from "../ui/dialog";
import { IconButton } from "../ui/button";
import { Icon } from "../ui/icon";

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a
      className="flex min-w-0 items-center gap-3"
      href="#schedule"
      aria-label="بلو باتل، برنامه‌ریزی تولید"
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-[13px] bg-linear-145 from-[#52d9ff] via-[#007bff] to-[#0056cf] text-white shadow-[inset_0_1px_0_#a5edff,0_5px_16px_#006cd42b]">
        <Icon name="factory" size={25} />
      </span>
      <span
        className={`flex-col whitespace-nowrap ${compact ? "hidden" : "hidden min-[1280px]:flex"}`}
      >
        <strong className="text-[23px] leading-snug">بلو باتل</strong>
        <small className="text-[13px] text-muted">برنامه‌ریزی تولید</small>
      </span>
    </a>
  );
}

function ThemeToggle({ compact = false }: { compact?: boolean }) {
  function toggle() {
    const next =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("production-theme", next);
    } catch {
      return;
    }
  }
  return (
    <button
      className={`group flex w-full items-center gap-3 border-t border-line pt-4 text-[13px] text-muted ${compact ? "justify-center" : "px-2"}`}
      onClick={toggle}
      aria-label="تغییر حالت روشن و تاریک"
    >
      <span className={compact ? "hidden" : "flex items-center gap-3"}>
        <Icon name="moon" />
        حالت تاریک
      </span>
      <span
        className={`h-[22px] w-9 rounded-full bg-accent p-[3px] [[data-theme=light]_&]:bg-slate-400 ${compact ? "" : "ms-auto"}`}
        aria-hidden="true"
      >
        <span className="grid size-4 place-items-center rounded-full bg-white text-accent transition-transform duration-200 [[data-theme=light]_&]:-translate-x-[14px]">
          <Icon name="check" size={11} />
        </span>
      </span>
    </button>
  );
}

function Navigation({
  compact = false,
  onNavigate,
}: {
  compact?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <nav className="space-y-2" aria-label="منوی اصلی">
      <a
        className={`flex min-h-11 items-center gap-3 rounded-[13px] bg-linear-120 from-[#0879ed] to-[#0758bd] px-3 py-3 text-[13px] text-white shadow-[inset_0_1px_0_#ffffff24,0_5px_16px_#006cd426] ${compact ? "justify-center" : ""}`}
        href="#schedule"
        aria-label="برنامه‌ریزی تولید"
        aria-current="page"
        onClick={onNavigate}
      >
        <Icon name="calendar" />
        <span className={compact ? "hidden" : ""}>برنامه‌ریزی تولید</span>
      </a>
      <a
        className={`flex min-h-11 items-center gap-3 rounded-[13px] px-3 py-3 text-[13px] text-muted transition-colors hover:bg-control hover:text-foreground ${compact ? "justify-center" : ""}`}
        href="#timeline"
        aria-label="نمای زمانی"
        onClick={onNavigate}
      >
        <Icon name="chart" />
        <span className={compact ? "hidden" : ""}>نمای زمانی</span>
      </a>
    </nav>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="overflow-x-clip">
      <a
        className="fixed -top-20 right-5 z-100 rounded-xl bg-accent px-5 py-3 text-white focus:top-3"
        href="#main-content"
      >
        رفتن به محتوای اصلی
      </a>
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[image:var(--wall)]"
        aria-hidden="true"
      >
        <i className="absolute -top-[70px] left-[7%] size-[300px] rounded-full bg-[radial-gradient(circle_at_30%_28%,#ffd98a,#e8932a_42%,#a2520c_80%,#5a2c05)] opacity-80 max-[760px]:-top-[110px] max-[760px]:-left-[60px]" />
        <i className="absolute top-[36%] -right-[150px] size-[540px] rounded-full bg-[radial-gradient(circle_at_32%_28%,#6fb2ff,#1471f0_34%,#0a3f9e_68%,#041d52)] max-[760px]:-right-[340px]" />
        <i className="absolute -bottom-[140px] -left-[120px] size-[460px] rounded-full bg-[radial-gradient(circle_at_34%_30%,#9cefff,#23b3cf_40%,#0b6d86_78%,#04384a)] max-[760px]:-bottom-[190px] max-[760px]:-left-[240px]" />
        <i className="absolute right-[46%] bottom-[7%] size-[200px] rounded-full bg-[radial-gradient(circle_at_34%_30%,#a6f5cf,#2fbf85_42%,#137a55_80%,#073d2b)]" />
        <i className="absolute top-[54%] right-[60%] size-[150px] rounded-full bg-[radial-gradient(circle_at_30%_26%,#e6edf7,#93a3b9_35%,#4b5a70_75%,#222b38)]" />
      </div>
      <aside
        className={`glass fixed inset-y-4 right-4 z-40 hidden w-[84px] flex-col rounded-[30px] bg-[var(--sidebar-glass)] px-[13px] py-4 transition-[width] duration-300 min-[761px]:flex ${collapsed ? "" : "min-[1280px]:w-64"}`}
        aria-label="منوی کناری"
      >
        <div
          className={`mb-6 flex items-center gap-2 ${collapsed ? "flex-col" : "flex-col min-[1280px]:flex-row"}`}
        >
          <Brand compact={collapsed} />
          <span className="hidden min-[1280px]:block">
            <IconButton
              aria-label={collapsed ? "گسترش منو" : "جمع کردن منو"}
              aria-pressed={collapsed}
              onClick={() => setCollapsed(!collapsed)}
            >
              <Icon name="panel" size={17} />
            </IconButton>
          </span>
        </div>
        <button
          className="mb-6 flex h-10 items-center justify-center gap-2 rounded-full border border-line-strong bg-control px-3 text-[13px] text-muted"
          onClick={() => document.getElementById("task-search")?.focus()}
          aria-label="جست‌وجو در وظایف"
        >
          <Icon name="search" />
          <span className={collapsed ? "hidden" : "hidden min-[1280px]:inline"}>
            جست‌وجوی وظیفه...
          </span>
        </button>
        <div className="hidden min-[1280px]:block">
          <Navigation compact={collapsed} />
        </div>
        <div className="min-[1280px]:hidden">
          <Navigation compact />
        </div>
        <div className="mt-auto pt-6">
          <div className="hidden min-[1280px]:block">
            <ThemeToggle compact={collapsed} />
          </div>
          <div className="min-[1280px]:hidden">
            <ThemeToggle compact />
          </div>
        </div>
      </aside>
      <div
        className={`min-h-dvh px-[14px] pt-3 pb-24 transition-none duration-300 min-[761px]:ms-[124px] min-[761px]:py-[26px] min-[761px]:pe-8 min-[761px]:ps-0 min-[1280px]:transition-[margin] ${collapsed ? "" : "min-[1280px]:ms-[296px]"}`}
      >
        <header className="mb-7 flex min-h-15 items-center justify-between gap-4 px-0 py-2 min-[761px]:px-4">
          <div className="flex items-center gap-2">
            <span className="min-[761px]:hidden">
              <IconButton
                aria-label="باز کردن منو"
                onClick={() => setMenuOpen(true)}
              >
                <Icon name="menu" size={22} />
              </IconButton>
            </span>
            <div>
              <h2 className="text-base font-medium min-[761px]:text-xl">
                فضای کار تولید
              </h2>
              <p className="mt-1 flex items-center gap-2 text-[13px] text-muted">
                <span className="size-[7px] rounded-full bg-[#40d47b] shadow-[0_0_0_3px_#32cc6f20]" />
                برنامه‌ریزی وظایف
              </p>
            </div>
          </div>
          <IconButton
            aria-label="جست‌وجوی وظیفه"
            className="border border-line-strong bg-control"
            onClick={() => document.getElementById("task-search")?.focus()}
          >
            <Icon name="search" size={20} />
          </IconButton>
        </header>
        <main id="main-content" className="min-w-0 min-[761px]:pe-4">
          {children}
        </main>
      </div>
      <nav
        className="glass fixed inset-x-[14px] bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex justify-around rounded-[25px] bg-[var(--sidebar-glass)] p-2 min-[761px]:hidden"
        aria-label="ناوبری موبایل"
      >
        <a
          className="flex flex-col items-center gap-1 px-3 py-1 text-[13px] text-accent-foreground"
          href="#schedule"
        >
          <Icon name="calendar" />
          برنامه‌ریزی
        </a>
        <a
          className="flex flex-col items-center gap-1 px-3 py-1 text-[13px] text-muted"
          href="#timeline"
        >
          <Icon name="chart" />
          نمای زمانی
        </a>
        <button
          className="flex flex-col items-center gap-1 px-3 py-1 text-[13px] text-muted"
          onClick={() => setMenuOpen(true)}
        >
          <Icon name="menu" />
          بیشتر
        </button>
      </nav>
      <Dialog
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="فضای کار تولید"
      >
        <div className="space-y-6">
          <Navigation onNavigate={() => setMenuOpen(false)} />
          <ThemeToggle />
        </div>
      </Dialog>
    </div>
  );
}
