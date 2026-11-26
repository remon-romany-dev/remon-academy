import Image from "next/image";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/reveal";
import { instructors } from "@/content/instructors";
import { proofs } from "@/content/site";
import { getLocale } from "@/i18n/locale";
import { personCopy } from "@/i18n/localize";
import { messages } from "@/i18n/messages";

export async function Instructor() {
  const locale = await getLocale();
  const m = messages[locale];
  const loop = [...proofs, ...proofs];
  return (
    <section id="instructor" className="defer overflow-hidden border-t border-line bg-surface/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-12 max-w-3xl">
          <p className="mb-3 text-base font-bold text-accent">{m.team.eyebrow}</p>
          <h2 className="font-display text-4xl leading-tight font-black sm:text-5xl">{m.team.title}</h2>
          <p className="mt-5 text-lg leading-8 text-muted">{m.team.body}</p>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((person, index) => {
            const copy = personCopy(person, locale);
            return (
              <Reveal as="li" key={person.id} delay={index * 40} className="overflow-hidden rounded-3xl border border-line bg-surface">
                <Image
                  src={person.photo}
                  alt={copy.name}
                  width={720}
                  height={720}
                  sizes="(min-width: 1024px) 240px, 50vw"
                  className="aspect-square w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="font-display text-2xl font-black">{copy.name}</h3>
                  <p className="mt-1 text-sm font-bold text-accent">{copy.role}</p>
                  <p className="mt-3 text-sm leading-7 text-muted">{copy.bio}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>

      <div className="mt-20">
        <p className="mb-6 px-5 text-center text-base text-muted">{m.team.proof}</p>
        <div className="relative overflow-hidden" dir={locale === "ar" ? "rtl" : "ltr"}>
          <div className="marquee gap-4 ps-4" style={{ "--dur": "55s" } as CSSProperties}>
            {loop.map((proof, index) => (
              <figure
                key={`${proof.file}-${index}`}
                aria-hidden={index >= proofs.length}
                className="relative w-72 shrink-0 overflow-hidden rounded-2xl border border-line sm:w-80"
              >
                <Image
                  src={`/work/${proof.file}.webp`}
                  alt={index < proofs.length ? proof.name : ""}
                  width={960}
                  height={472}
                  sizes="320px"
                  className="aspect-[960/472] w-full object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pt-8 pb-3 text-sm font-bold">
                  {proof.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
