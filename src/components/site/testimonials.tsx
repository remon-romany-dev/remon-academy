import { Reveal } from "@/components/ui/reveal";
import { testimonials, testimonialsAreSamples } from "@/content/testimonials";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

/**
 * قسم الآراء. الأسماء بتظهر بس لما الرأي يكون لطالب حقيقي.
 */
export async function Testimonials() {
  const locale = await getLocale();
  const reviews = messages[locale].reviews;
  const items = testimonialsAreSamples
    ? reviews.items.map((item) => ({ quote: item.quote, course: item.course, name: "" }))
    : testimonials;
  if (items.length === 0) {
    return null;
  }
  return (
    <section id="reviews" className="defer mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
      <Reveal className="mb-12 max-w-2xl">
        <p className="mb-3 text-base font-bold text-accent">{reviews.eyebrow}</p>
        <h2 className="font-display text-4xl leading-tight font-black sm:text-5xl">
          {testimonialsAreSamples ? reviews.title : locale === "ar" ? "اللي اتعلموا قبلك بيقولوا إيه" : "What people who finished say"}
        </h2>
      </Reveal>
      <ul className="grid gap-4 md:grid-cols-3">
        {items.map((item, index) => (
          <Reveal as="li" key={`${item.course}-${index}`} delay={index * 60}>
            <figure className="h-full rounded-3xl border border-line bg-surface p-7">
              <blockquote className="text-lg leading-8">{item.quote}</blockquote>
              <figcaption className="mt-5 text-sm text-muted">
                {item.name && !testimonialsAreSamples ? <strong className="block text-base text-foreground">{item.name}</strong> : null}
                {item.course}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
