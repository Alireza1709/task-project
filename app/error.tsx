"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-5 p-6 text-center">
      <h1 className="text-[26px] font-medium">
        نمایش برنامه با مشکل روبه‌رو شد
      </h1>
      <p className="text-[13px] leading-7 text-muted">
        دوباره تلاش کنید. ترتیب ذخیره‌شده شما در مرورگر باقی می‌ماند.
      </p>
      <Button variant="primary" onClick={reset}>
        تلاش دوباره
      </Button>
    </main>
  );
}
