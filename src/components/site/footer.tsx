import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { getCatalog } from "@/lib/catalog";
import { getLocale } from "@/i18n/locale";
import { localizeCourse, localizeTracks } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

const linkClass = "flex min-h-11 items-center text-base text-muted hover:text-accent";

export async function SiteFooter() {
  const locale = await getLocale();
  const m = messages[locale].footer;
  const courses = (await getCatalog()).map((course) => localizeCourse(course, locale));
  const tracks = localizeTracks(locale);
  return (
    <footer className="defer border-t border-line bg-surface/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 lg:grid-cols-[1fr_0.7fr_1.6fr_0.7fr]">
        <div>
          <Logo locale={locale} />
          <p className="mt-4 max-w-xs text-base leading-7 text-muted">{m.blurb}</p>
        </div>
        <nav aria-label={m.tracks}>
          <h2 className="font-display mb-4 text-lg font-black">{m.tracks}</h2>
          <ul className="space-y-1">
            {tracks.map((track) => (
              <li key={track.id}>
                <Link href={`/courses#list-f-${track.id}`} className={linkClass}>
                  {track.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={m.allCourses}>
          <h2 className="font-display mb-4 text-lg font-black">{m.allCourses}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {tracks.map((track) => {
              const items = courses.filter((course) => course.track === track.id);
              return (
                <details key={track.id} className="rounded-2xl border border-line px-4 py-2">
                  <summary className="cursor-pointer py-2 font-bold">{track.title}</summary>
                  <ul className="pb-2">
                    {items.map((course) => (
                      <li key={course.slug}>
                        <Link href={`/courses/${course.slug}`} className="block py-1.5 text-sm text-muted hover:text-accent">
                          {course.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </div>
        </nav>
        <nav aria-label={m.links}>
          <h2 className="font-display mb-4 text-lg font-black">{m.links}</h2>
          <ul className="space-y-1">
            <li>
              <Link href="/goals" className={linkClass}>
                {m.goals}
              </Link>
            </li>
            <li>
              <Link href="/diplomas" className={linkClass}>
                {m.diplomas}
              </Link>
            </li>
            <li>
              <Link href="/kids" className={linkClass}>
                {m.kids}
              </Link>
            </li>
            <li>
              <Link href="/verify" className={linkClass}>
                {m.verify}
              </Link>
            </li>
            <li>
              <Link href="/#how" className={linkClass}>
                {m.how}
              </Link>
            </li>
            <li>
              <Link href="/#instructor" className={linkClass}>
                {m.team}
              </Link>
            </li>
            <li>
              <Link href="/#faq" className={linkClass}>
                {m.faq}
              </Link>
            </li>
            <li>
              <Link href="/career" className={linkClass}>
                {m.after}
              </Link>
            </li>
            <li>
              <a href="https://remonromany.com" rel="noopener" className={linkClass}>
                {m.portfolio}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line px-5 py-4 text-sm text-muted md:px-8">
        <p>© 2026 {locale === "ar" ? "أكاديمية ريمون" : "Remon Academy"} · Remon Romany</p>
        <nav aria-label={m.links} className="flex flex-wrap">
          {[
            { href: "/about", label: m.about },
            { href: "/terms", label: m.terms },
            { href: "/privacy", label: m.privacy },
            { href: "/refund", label: m.refund },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="flex min-h-11 items-center px-3 hover:text-accent">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
