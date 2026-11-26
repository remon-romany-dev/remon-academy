import { HeaderBar } from "@/components/site/header-bar";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

export async function SiteHeader() {
  const locale = await getLocale();
  return <HeaderBar locale={locale} m={messages[locale]} />;
}
