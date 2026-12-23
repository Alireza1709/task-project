import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-5 p-6 text-center">
      <h1 className="text-[26px] font-medium">این صفحه پیدا نشد</h1>
      <p className="text-[13px] leading-7 text-muted">
        برای مشاهده وظایف به برنامه تولید برگردید.
      </p>
      <Link
        className="inline-flex min-h-10 items-center rounded-full bg-accent px-5 py-2 text-[13px] text-white transition-colors hover:bg-blue-500"
        href="/"
      >
        بازگشت به برنامه
      </Link>
    </main>
  );
}
