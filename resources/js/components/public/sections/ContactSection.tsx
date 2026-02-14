import { motion } from 'framer-motion';
import { useForm, usePage } from '@inertiajs/react';
import { MessageCircle, MapPin } from 'lucide-react';
import { slideUp, viewportOnce } from '@/lib/animation';

interface ContactSectionProps {
    data: {
        title?: string;
        show_form?: boolean;
        show_map?: boolean;
        show_whatsapp?: boolean;
    };
}

export default function ContactSection({ data }: ContactSectionProps) {
    const { clientSettings, whatsappUrl } = usePage<{
        clientSettings: Record<string, string>;
        whatsappUrl: string | null;
    }>().props;

    const primaryColor = clientSettings?.primary_color || '#2563eb';

    const {
        data: formData,
        setData,
        post,
        processing,
        reset,
        wasSuccessful,
    } = useForm({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => reset(),
        });
    };

    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={slideUp}
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        >
            {data.title && (
                <motion.h2
                    variants={slideUp}
                    className="mb-10 text-center text-3xl font-bold text-gray-900 dark:text-white"
                >
                    {data.title}
                </motion.h2>
            )}

            <div className="grid gap-8 lg:grid-cols-2">
                {/* Contact Form */}
                {data.show_form && (
                    <motion.div variants={slideUp}>
                        {wasSuccessful ? (
                            <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center dark:border-green-900 dark:bg-green-950/30">
                                <p className="text-lg font-medium text-green-800 dark:text-green-400">
                                    Thank you! Your message has been sent.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Name *"
                                        value={formData.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                        required
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-transparent focus:ring-2 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                        style={
                                            {
                                                '--tw-ring-color': primaryColor,
                                            } as any
                                        }
                                    />
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={formData.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone"
                                        value={formData.phone}
                                        onChange={(e) =>
                                            setData('phone', e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <textarea
                                        placeholder="Your Message *"
                                        value={formData.message}
                                        onChange={(e) =>
                                            setData('message', e.target.value)
                                        }
                                        required
                                        rows={5}
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                    />
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-lg px-8 py-3 font-semibold text-white transition-transform hover:scale-105 disabled:opacity-50"
                                        style={{
                                            backgroundColor: primaryColor,
                                        }}
                                    >
                                        {processing
                                            ? 'Sending...'
                                            : 'Send Message'}
                                    </button>

                                    {data.show_whatsapp && whatsappUrl && (
                                        <a
                                            href={whatsappUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-lg px-6 py-3 font-semibold text-white transition-transform hover:scale-105"
                                            style={{
                                                backgroundColor: '#25D366',
                                            }}
                                        >
                                            <MessageCircle className="h-5 w-5" />
                                            WhatsApp
                                        </a>
                                    )}
                                </div>
                            </form>
                        )}
                    </motion.div>
                )}

                {/* Map + Info */}
                <motion.div variants={slideUp} className="space-y-6">
                    {data.show_map && clientSettings?.google_maps_embed && (
                        <div className="overflow-hidden rounded-xl">
                            <iframe
                                src={clientSettings.google_maps_embed}
                                width="100%"
                                height="300"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    )}

                    {clientSettings?.address && (
                        <div className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                            <MapPin
                                className="mt-1 h-5 w-5 shrink-0"
                                style={{ color: primaryColor }}
                            />
                            <p>{clientSettings.address}</p>
                        </div>
                    )}
                </motion.div>
            </div>
        </motion.section>
    );
}
