<?php

namespace App\Services;

class WhatsAppService
{
    /**
     * Generate a WhatsApp click-to-chat URL.
     *
     * @param string $number Phone number (with country code, e.g., 6281234567890)
     * @param string|null $message Optional pre-filled message
     * @return string The wa.me URL
     */
    public static function generateUrl(string $number, ?string $message = null): string
    {
        // Remove non-digit characters
        $clean = preg_replace('/\D/', '', $number);

        $url = "https://wa.me/{$clean}";

        if ($message) {
            $url .= '?text=' . urlencode($message);
        }

        return $url;
    }

    /**
     * Generate WhatsApp URL from a client's settings.
     *
     * @param \App\Models\Client $client
     * @param string|null $customMessage Override the default template
     * @return string|null Returns null if no WhatsApp number is configured
     */
    public static function generateFromClient($client, ?string $customMessage = null): ?string
    {
        $number = $client->setting('whatsapp_number');

        if (! $number) {
            return null;
        }

        $message = $customMessage ?? $client->setting('whatsapp_message_template');

        return static::generateUrl($number, $message);
    }
}
