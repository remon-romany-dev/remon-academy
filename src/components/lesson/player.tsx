export function LessonPlayer({
  title,
  embedUrl,
  empty,
  live,
}: {
  title: string;
  embedUrl?: string;
  empty?: string;
  live?: { label: string; body: string; recording: string };
}) {
  if (embedUrl) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-black">
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }
  return (
    <div className="rounded-2xl border border-[var(--tc-line,var(--color-line))] bg-black/40 p-6">
      <p className="inline-flex items-center gap-2 rounded-full bg-[var(--tc-soft,transparent)] px-3 py-1 text-sm font-bold text-[var(--tc,var(--color-accent))]">
        <span aria-hidden className="size-2 rounded-full bg-[#25d366]" />
        {live?.label ?? "الحصة المباشرة"}
      </p>
      <p className="font-display mt-4 text-xl font-black">{title}</p>
      <p className="mt-3 text-base leading-7 text-foreground">
        {live?.body ?? empty ?? "الحصة المباشرة شغالة مع الدفعة على Google Meet أو في القاعة."}
      </p>
      <p className="mt-3 text-sm leading-7 text-muted">
        {live?.recording ?? "كل حصة بتتسجل، والتسجيل بيظهر في الدرس بعد ما الحصة تخلص."}
      </p>
    </div>
  );
}
