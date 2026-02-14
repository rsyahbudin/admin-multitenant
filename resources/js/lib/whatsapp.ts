/**
 * WhatsApp URL generator utility.
 */

/**
 * Generate a WhatsApp click-to-chat URL.
 *
 * @param number - Phone number (with country code, e.g. "6281234567890")
 * @param message - Optional pre-filled message
 * @returns The wa.me URL
 */
export function generateWhatsAppUrl(number: string, message?: string): string {
    const clean = number.replace(/\D/g, '');
    const url = `https://wa.me/${clean}`;
    return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}

/**
 * Generate WhatsApp URL from client settings.
 *
 * @param settings - Client settings key-value object
 * @param customMessage - Override the default template message
 * @returns The wa.me URL or null if no WhatsApp number configured
 */
export function generateWhatsAppFromSettings(
    settings: Record<string, string>,
    customMessage?: string,
): string | null {
    const number = settings?.whatsapp_number;
    if (!number) return null;

    const message = customMessage ?? settings?.whatsapp_message_template;
    return generateWhatsAppUrl(number, message);
}

/**
 * Generate WhatsApp URL for ordering a specific item.
 *
 * @param settings - Client settings key-value object
 * @param itemTitle - Item name to include in message
 * @param price - Optional price to include
 * @returns The wa.me URL or null
 */
export function generateWhatsAppOrderUrl(
    settings: Record<string, string>,
    itemTitle: string,
    price?: string | null,
): string | null {
    const number = settings?.whatsapp_number;
    if (!number) return null;

    let message = `Hi! I'd like to order: ${itemTitle}`;
    if (price) {
        const formatted = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(Number(price));
        message += ` (${formatted})`;
    }

    return generateWhatsAppUrl(number, message);
}
