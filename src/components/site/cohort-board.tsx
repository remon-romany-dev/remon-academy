import { formatCairo, formatCairoDay, type Cohort } from "@/lib/meetings";
import type { Locale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export function CohortBoard({ cohort, locale, attendance }: { cohort: Cohort; locale: Locale; attendance: string }) {
  const copy = messages[locale].cohort;
  const seats =
    cohort.seatsLeft === 0
      ? copy.seatsFull
      : copy.seats.replace("{left}", String(cohort.seatsLeft)).replace("{seats}", String(cohort.seats));
  const progress = copy.progress.replace("{current}", String(cohort.sessionNumber)).replace("{total}", String(cohort.sessionCount));
  const percent = Math.round((cohort.sessionNumber / cohort.sessionCount) * 100);
  const rows = [
    { label: copy.started, value: formatCairoDay(cohort.startedAt, locale) },
    { label: copy.nextClass, value: formatCairo(cohort.nextSession, locale) },
    { label: copy.ends, value: formatCairoDay(cohort.endsAt, locale) },
    { label: copy.nextBatch, value: formatCairoDay(cohort.nextCohortAt, locale) },
  ];
  return (
    <div className="mt-6 max-w-xl rounded-2xl border border-[var(--tc-line,var(--color-line))] bg-surface/80 px-5 py-4">
      <p className="flex flex-wrap items-center justify-between gap-2 text-base font-bold">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="size-2.5 rounded-full bg-[#25d366]" />
          {copy.running}
        </span>
        <span className="text-sm text-muted">{progress}</span>
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" aria-hidden>
        <div className="h-full rounded-full bg-[var(--tc,var(--color-accent))]" style={{ width: `${percent}%` }} />
      </div>
      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-muted">{row.label}</dt>
            <dd className="mt-1 font-bold">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm font-bold">
        {attendance} · {seats}
      </p>
    </div>
  );
}
