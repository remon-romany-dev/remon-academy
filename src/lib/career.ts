import { kidsSlugs } from "@/content/paths";

export const CAREER_SEATS = 5;

export function courseOffersCareer(slug: string): boolean {
  return !(kidsSlugs as readonly string[]).includes(slug);
}
