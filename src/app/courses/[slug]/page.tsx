import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Spotlight } from "@/components/ui/spotlight";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { JsonLd } from "@/components/site/json-ld";
import { TrackVisual } from "@/components/visuals/track-visual";
import { LessonPlayer } from "@/components/lesson/player";
import { PAYMENT, whatsappLink } from "@/content/contact";
import { instructorFor } from "@/content/instructors";
import { coursePlaces } from "@/content/paths";
import { courses, formatEgp, SITE_URL, trackById } from "@/content/site";
import { getCatalog, getCourse } from "@/lib/catalog";
import { CohortBoard } from "@/components/site/cohort-board";
import { courseCohort, formatCairo, requestNow } from "@/lib/meetings";
import { installmentPlan } from "@/lib/installments";
import { courseOffersCareer } from "@/lib/career";
import { courseExtras } from "@/content/course-extras";
import { getLocale } from "@/i18n/locale";
import { localizeCourse, localizeDiplomas, localizeGoals, localizeTrack, personCopy } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata(props: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const found = await getCourse(slug);
  if (!found) {
    return {};
  }
  const locale = await getLocale();
  const course = localizeCourse(found, locale);
  const track = localizeTrack(trackById(course.track), locale);
  const title = locale === "ar" ? `كورس ${course.title} (${course.hours} ساعة)` : `${course.title} (${course.hours} hours)`;
  const description = `${course.summary} ${track.title}. ${course.attendance}.`;
  return {
    title,
    description,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: {
      type: "website",
      url: `/courses/${course.slug}`,
      title: `${title} | ${locale === "ar" ? "أكاديمية ريمون" : "Remon Academy"}`,
      description,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      siteName: locale === "ar" ? "أكاديمية ريمون" : "Remon Academy",
    },
  };
}

const arrow = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="rotate-180">
    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default async function CoursePage(props: PageProps<"/courses/[slug]">) {
  const { slug } = await props.params;
  const locale = await getLocale();
  const m = messages[locale];
  const found = await getCourse(slug);
  if (!found) {
    notFound();
  }
  const course = localizeCourse(found, locale);
  const payments = installmentPlan(course.priceEgp);
  const catalog = (await getCatalog()).map((item) => localizeCourse(item, locale));
  const track = localizeTrack(trackById(course.track), locale);
  const hue = { "--h": track.hue } as CSSProperties;
  const now = await requestNow();
  const cohort = courseCohort({
    slug: course.slug,
    track: course.track,
    hours: course.hours,
    modules: course.modules.length,
    groupStartsAt: course.groupStartsAt,
    seats: course.seats,
    seatsTaken: course.seatsTaken,
    now,
  });
  const live = {
    label: m.cohort.liveTitle,
    body: m.cohort.liveBody.replace("{when}", formatCairo(cohort.nextSession, locale)),
    recording: m.cohort.recording,
  };
  const teacher = personCopy(instructorFor(course.slug, course.track), locale);
  const extras = courseExtras(course, locale);
  const places = coursePlaces(course.slug);
  const related = [
    ...catalog.filter((item) => item.track === course.track && item.slug !== course.slug),
    ...catalog.filter((item) => item.track !== course.track),
  ].slice(0, 3);

  const courseLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: course.title,
        description: course.summary,
        url: `${SITE_URL}/courses/${course.slug}`,
        inLanguage: locale,
        timeRequired: `PT${course.hours}H`,
        educationalLevel: "Beginner",
        teaches: course.outcomes,
        offers: {
          "@type": "Offer",
          price: course.priceEgp,
          priceCurrency: "EGP",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/courses/${course.slug}`,
        },
        provider: { "@type": "EducationalOrganization", name: locale === "ar" ? "أكاديمية ريمون" : "Remon Academy", url: SITE_URL },
        instructor: { "@type": "Person", name: teacher.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: locale === "ar" ? "الرئيسية" : "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: m.nav.courses, item: `${SITE_URL}/#courses` },
          { "@type": "ListItem", position: 3, name: course.title, item: `${SITE_URL}/courses/${course.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={courseLd} />
      <ScrollProgress />
      <CursorGlow />
      <Spotlight />
      <SiteHeader />
      <main className="tc" style={hue}>
        <section className="relative isolate overflow-hidden pt-28 pb-16 lg:pb-24">
          <div className="hero-bg" aria-hidden />
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <nav aria-label={m.course.home} className="mb-8 text-sm text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="inline-flex min-h-11 items-center hover:text-accent">
                    {m.course.home}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/#courses" className="inline-flex min-h-11 items-center hover:text-accent">
                    {m.nav.courses}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-foreground">
                  {course.title}
                </li>
              </ol>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <span className="inline-flex rounded-full bg-[var(--tc-soft)] px-4 py-1.5 text-base font-bold text-[var(--tc)]">
                  {track.title}
                </span>
                <h1 className="font-display mt-5 text-5xl leading-[1.2] font-black sm:text-6xl lg:text-7xl">
                  {course.title}
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-muted sm:text-xl">{course.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  <li className="rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-medium">
                    {course.hours} {m.catalog.hours}
                  </li>
                  <li className="rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-medium">
                    {course.attendance}
                  </li>
                  <li className="rounded-full border border-line bg-surface/70 px-4 py-2 text-sm font-medium">
                    {m.course.certificate}
                  </li>
                </ul>
                <CohortBoard cohort={cohort} locale={locale} attendance={course.attendance} />
                {places.length > 0 ? (
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold">
                    {places.map((place) => {
                      const slugPart = place.href.split("/")[2];
                      const label =
                        locale === "ar"
                          ? place.label
                          : place.href === "/kids"
                            ? m.paths.kids
                            : place.href.startsWith("/goals/")
                              ? (localizeGoals(locale).find((goal) => goal.slug === slugPart)?.title ?? place.label)
                              : place.href.startsWith("/diplomas/")
                                ? (localizeDiplomas(locale).find((diploma) => diploma.slug === slugPart)?.title ?? place.label)
                                : place.label;
                      return (
                        <Link key={place.href} href={place.href} className="text-accent">
                          {label}
                        </Link>
                      );
                    })}
                  </p>
                ) : null}
                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <Magnetic
                    href={`/learn/${course.slug}?lesson=1`}
                    className="inline-flex min-h-14 items-center gap-3 rounded-full bg-accent px-8 text-lg font-bold text-accent-ink shadow-[0_12px_40px_-8px_oklch(0.88_0.23_140/0.55)]"
                  >
                    {m.course.seeSyllabus}
                    {arrow}
                  </Magnetic>
                  <Link
                    href={`/checkout/${course.slug}`}
                    className="inline-flex min-h-14 items-center rounded-full border border-line px-7 text-lg font-bold transition-colors hover:border-accent hover:text-accent"
                  >
                    {m.course.subscribe}
                  </Link>
                  <p>
                    <span className="block text-xs text-muted">{m.course.price}</span>
                    <span className="font-display text-3xl font-black">
                      {formatEgp(course.priceEgp)} <span className="text-base font-bold text-muted">{m.bundles.currency}</span>
                      {course.listPriceEgp && course.listPriceEgp > course.priceEgp ? (
                        <span className="ms-2 text-base font-medium text-muted line-through">{formatEgp(course.listPriceEgp)}</span>
                      ) : null}
                    </span>
                    {payments.parts === 2 ? (
                      <span className="mt-1 block max-w-xs text-sm leading-6 text-muted">
                        {m.course.installmentShort.replace("{first}", formatEgp(payments.first)).replace("{second}", formatEgp(payments.second))}
                      </span>
                    ) : null}
                  </p>
                </div>
              </div>
              <TrackVisual track={course.track} className="float-slow mx-auto aspect-[5/3] w-full max-w-lg" />
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:px-8 lg:grid-cols-[1.3fr_0.7fr] lg:pb-28">
          <div className="space-y-16">
            <Reveal as="section" className="">
              <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.outcomes}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((item) => (
                  <li key={item} className="flex gap-3 rounded-2xl border border-line bg-surface p-5 text-base leading-7">
                    <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--tc)] text-accent-ink" aria-hidden>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="section">
              <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.syllabus}</h2>
              <ol className="mt-6 space-y-3">
                {course.modules.map((item, index) => (
                  <li
                    key={item}
                    className={`flex items-start gap-4 rounded-2xl border bg-surface p-4 pe-6 ${index === cohort.moduleIndex ? "border-[var(--tc-line)]" : "border-line"}`}
                  >
                    <span className="font-display flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--tc-soft)] text-xl font-black text-[var(--tc)]">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-lg font-bold">{item}</span>
                        {index < cohort.moduleIndex ? (
                          <span className="ms-auto shrink-0 text-sm font-bold text-muted">{m.cohort.doneModule}</span>
                        ) : index === cohort.moduleIndex ? (
                          <span className="ms-auto shrink-0 rounded-full bg-[var(--tc-soft)] px-3 py-1 text-sm font-bold text-[var(--tc)]">{m.cohort.nowModule}</span>
                        ) : null}
                      </div>
                      {course.moduleDetails?.[index] ? (
                        <div className="mt-4 space-y-3 text-sm leading-7">
                          <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl bg-background/60 px-4 py-3">
                              <p className="font-bold">{locale === "ar" ? "هتتعلم" : "You will learn"}</p>
                              <ul className="mt-2 space-y-1 text-muted">
                                {course.moduleDetails[index].learn.map((line) => (
                                  <li key={line} className="flex gap-2">
                                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--tc)]" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="rounded-xl bg-background/60 px-4 py-3">
                              <p className="font-bold">{locale === "ar" ? "هتبني" : "You will build"}</p>
                              <ul className="mt-2 space-y-1 text-muted">
                                {course.moduleDetails[index].build.map((line) => (
                                  <li key={line} className="flex gap-2">
                                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--tc)]" />
                                    <span>{line}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                          <p className="rounded-xl border border-line px-4 py-3 text-muted">
                            <span className="font-bold text-foreground">{locale === "ar" ? "النتيجة: " : "Outcome: "}</span>
                            {course.moduleDetails[index].result}
                          </p>
                        </div>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal as="section">
              <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.tools}</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {extras.tools.map((tool) => (
                  <li key={tool.name} className="rounded-2xl border border-line bg-surface p-5">
                    <p className="font-bold">{tool.name}</p>
                    <p className="mt-2 text-sm leading-7 text-muted">{tool.use}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="section">
              <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.projects}</h2>
              <ul className="mt-6 space-y-3">
                {extras.projects.map((project) => (
                  <li key={project.title} className="rounded-2xl border border-line bg-surface p-5">
                    <p className="font-bold">{project.title}</p>
                    <p className="mt-2 text-sm leading-7 text-muted">{project.body}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            {extras.roles.length > 0 ? (
              <Reveal as="section">
                <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.roles}</h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {extras.roles.map((role) => (
                    <li key={role} className="rounded-full bg-[var(--tc-soft)] px-4 py-2 text-sm font-bold text-[var(--tc)]">
                      {role}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-7 text-muted">{m.course.rolesNote}</p>
              </Reveal>
            ) : null}

            <Reveal as="section">
              <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.start}</h2>
              <ul className="mt-6 space-y-2 text-base leading-8 text-muted">
                {extras.start.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal as="section">
              <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.formats}</h2>
              <ul className="mt-6 space-y-2 text-base leading-8 text-muted">
                <li>{m.course.formatsOnline}</li>
                {course.attendance.includes("حضور") || course.attendance.includes("hall") ? <li>{m.course.formatsHall}</li> : null}
                <li>{m.course.formatsSame}</li>
              </ul>
            </Reveal>

            {courseOffersCareer(course.slug) ? (
              <Reveal as="section">
                <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.ready}</h2>
                <ul className="mt-6 space-y-2 text-base leading-8 text-muted">
                  {m.course.readyLines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            <Reveal as="section">
              <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.courseFaq}</h2>
              <dl className="mt-6 space-y-4">
                {extras.faq.map((item) => (
                  <div key={item.q} className="rounded-2xl border border-line bg-surface p-5">
                    <dt className="font-bold">{item.q}</dt>
                    <dd className="mt-2 text-sm leading-7 text-muted">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal as="section" className="">
              <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.who}</h2>
              <p className="mt-4 text-lg leading-8 text-muted">{course.audience}</p>
            </Reveal>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div
              id="first-lesson"
              className="scroll-mt-24 rounded-3xl border border-[var(--tc-line)] bg-surface p-7"
            >
              <p className="text-base font-bold text-[var(--tc)]">{teacher.name}</p>
              <h2 className="font-display mt-2 text-2xl leading-snug font-black">{teacher.role}</h2>
              <p className="mt-2 text-sm leading-7 text-muted">{m.course.sessions}</p>
              {course.freeLessonEmbedUrl ? (
                <div className="mt-5">
                  <LessonPlayer title={course.title} embedUrl={course.freeLessonEmbedUrl} empty={m.player} live={live} />
                </div>
              ) : (
                <div className="mt-5">
                  <LessonPlayer title={course.modules[cohort.moduleIndex] ?? course.title} empty={m.player} live={live} />
                  <a
                    href={`/learn/${course.slug}?lesson=1`}
                    className="mt-4 flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-bold text-accent-ink"
                  >
                    {m.course.openSyllabus}
                  </a>
                  <form action="/api/book" method="post" className="mt-3">
                    <input type="hidden" name="kind" value="course" />
                    <input type="hidden" name="title" value={course.title} />
                    <button type="submit" className="flex min-h-12 w-full items-center justify-center rounded-full bg-[#25d366] px-6 font-bold text-white">
                      {m.course.book}
                    </button>
                  </form>
                </div>
              )}
              <Link
                href={`/checkout/${course.slug}`}
                className="mt-4 flex min-h-14 items-center justify-center rounded-full bg-accent text-lg font-bold text-accent-ink"
              >
                {m.course.subscribe}
              </Link>
              <dl className="mt-6 space-y-3 text-base">
                <div className="flex justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-muted">{m.course.duration}</dt>
                  <dd className="font-bold">{course.hours} {m.catalog.hours}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-muted">{m.course.method}</dt>
                  <dd className="font-bold">{course.attendance}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-line pb-3">
                  <dt className="text-muted">{m.course.price}</dt>
                  <dd className="text-end font-bold">
                    <span className="block">{formatEgp(course.priceEgp)} {m.bundles.currency}</span>
                    {course.listPriceEgp && course.listPriceEgp > course.priceEgp ? (
                      <span className="block text-sm font-medium text-muted line-through">{formatEgp(course.listPriceEgp)}</span>
                    ) : null}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 space-y-2 text-sm leading-7 text-muted">
                {payments.parts === 2 ? (
                  <p>{m.course.installmentShort.replace("{first}", formatEgp(payments.first)).replace("{second}", formatEgp(payments.second))}</p>
                ) : null}
                <p>
                  {m.catalog.pay} <span dir="ltr">{PAYMENT.instapayAddress}</span>
                </p>
                <p>
                  {m.course.vodafone} <span dir="ltr">{PAYMENT.vodafoneCashNumber}</span>
                </p>
              </div>
            </div>
            <div className="mt-4 rounded-3xl border border-line bg-surface p-7">
              <h2 className="font-display text-2xl font-black">{m.cohort.mentorTitle}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{m.cohort.mentorBody.replace("{name}", teacher.name)}</p>
              <a
                href={whatsappLink(m.cohort.mentorMessage.replace("{title}", course.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-12 w-full items-center justify-center rounded-full border border-line px-6 font-bold"
              >
                {m.cohort.mentorAsk}
              </a>
            </div>
            <div className="mt-4 rounded-3xl border border-line bg-surface p-7">
              <h2 className="font-display text-2xl font-black">{m.cohort.certificateTitle}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{m.cohort.certificateBody}</p>
              <Link href="/verify" className="mt-4 inline-flex font-bold text-accent">
                {m.verify.title}
              </Link>
            </div>
            {courseOffersCareer(course.slug) ? (
              <div className="mt-4 rounded-3xl border border-line bg-surface p-7">
                <h2 className="font-display text-2xl font-black">{m.career.cardTitle}</h2>
                <ul className="mt-3 space-y-2 text-sm leading-7 text-muted">
                  {m.career.cardLines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <Link href="/career" className="mt-4 inline-flex font-bold text-accent">
                  {m.career.cardLink}
                </Link>
              </div>
            ) : null}
          </aside>
        </div>

        <section className="border-t border-line bg-surface/40 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="font-display text-3xl font-black sm:text-4xl">{m.course.related}</h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((item) => {
                const itemTrack = localizeTrack(trackById(item.track), locale);
                return (
                  <article
                    key={item.slug}
                    style={{ "--h": itemTrack.hue } as CSSProperties}
                    className="spot tc relative rounded-3xl p-6"
                  >
                    <span className="rounded-full bg-[var(--tc-soft)] px-3 py-1 text-sm font-bold text-[var(--tc)]">
                      {itemTrack.title}
                    </span>
                    <h3 className="font-display mt-5 text-2xl leading-snug font-black">
                      <Link href={`/courses/${item.slug}`} className="after:absolute after:inset-0 after:content-['']">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm text-muted">
                      {item.hours} {m.catalog.hours} · {formatEgp(item.priceEgp)} {m.bundles.currency}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
