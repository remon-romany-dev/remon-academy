import Link from "next/link";
import { formatEgp, type Course } from "@/content/site";
import { groupSentence, requestNow } from "@/lib/meetings";
import { getLocale } from "@/i18n/locale";
import { localizeCourse } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

export async function PathCourse({
  course,
  note,
  index,
  label,
}: {
  course: Course;
  note: string;
  index?: number;
  label?: string;
}) {
  const locale = await getLocale();
  const shown = localizeCourse(course, locale);
  const nextGroup = groupSentence({ ...shown, now: await requestNow(), locale });
  const m = messages[locale];
  const step = label ?? (index === undefined ? undefined : locale === "ar" ? `الخطوة ${index}` : `Step ${index}`);
  return (
    <article className="rounded-3xl border border-line bg-surface p-6">
      {step ? <p className="text-sm font-bold text-accent">{step}</p> : null}
      <h3 className="font-display mt-2 text-2xl font-black">
        <Link href={`/courses/${course.slug}`} className="hover:text-accent">
          {shown.title}
        </Link>
      </h3>
      <p className="mt-2 text-base leading-7 text-muted">{note}</p>
      <p className="mt-3 text-sm text-muted">
        {shown.hours} {m.catalog.hours} · {shown.attendance} · {formatEgp(shown.priceEgp)} {m.bundles.currency}
      </p>
      {nextGroup ? <p className="mt-3 text-sm leading-7 font-bold">{nextGroup}</p> : null}
    </article>
  );
}
