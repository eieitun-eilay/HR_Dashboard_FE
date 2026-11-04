import { cn } from "@/common/utils/cn";

export function CandidateShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-dvh bg-neutral-50 dark:bg-neutral-950">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-10 sm:py-16">
        <header className="flex items-center gap-2">
          <span
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-lg",
              "bg-blue-600 text-sm font-bold text-white",
            )}
            aria-hidden
          >
            T
          </span>
          <span className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
            TaloTrace
          </span>
        </header>

        {children}

        <p className="text-center text-xs text-neutral-400 dark:text-neutral-500">
          Trouble with this link? Ask the recruiting team to send a new invite.
        </p>
      </div>
    </main>
  );
}

export function CandidateCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm",
        "dark:border-neutral-800 dark:bg-neutral-900",
        className,
      )}
    >
      {children}
    </section>
  );
}
