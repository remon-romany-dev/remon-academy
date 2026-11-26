import { whatsappLink } from "@/content/contact";
import { getLocale } from "@/i18n/locale";
import { messages } from "@/i18n/messages";

/** زر واتساب ثابت في كل الصفحات. */
export async function WhatsAppButton() {
  const locale = await getLocale();
  const contact = messages[locale].contact;
  return (
    <a
      href={whatsappLink(contact.wa)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={contact.whatsapp}
      className="fixed start-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.6)] transition-transform hover:scale-110 sm:start-6 sm:bottom-6"
    >
      <svg width="30" height="30" viewBox="0 0 32 32" fill="currentColor" aria-hidden>
        <path d="M16.04 3C9.4 3 4 8.4 4 15.03c0 2.13.56 4.2 1.62 6.02L4 29l8.15-1.58a12 12 0 0 0 3.89.64h.01C22.68 28.06 28 22.66 28 16.03 28 9.4 22.68 3 16.04 3zm0 22.03a9.9 9.9 0 0 1-3.37-.59l-.24-.09-4.84.94.96-4.7-.16-.25a9.96 9.96 0 0 1-1.53-5.3c0-5.5 4.48-9.98 9.99-9.98 5.5 0 9.98 4.48 9.98 9.98 0 5.5-4.48 9.99-9.99 9.99h.2zm5.5-7.47c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.5h-.58c-.2 0-.52.07-.8.37s-1.04 1.02-1.04 2.48c0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35z" />
      </svg>
    </a>
  );
}
