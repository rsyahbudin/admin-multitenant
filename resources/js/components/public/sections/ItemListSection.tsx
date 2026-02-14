import { motion } from 'framer-motion';
import { usePage } from '@inertiajs/react';
import { MessageCircle } from 'lucide-react';
import { staggerContainer, staggerItem, viewportOnce } from '@/lib/animation';
import { generateWhatsAppOrderUrl } from '@/lib/whatsapp';
import type { Item } from '@/types';

interface ItemListSectionProps {
    data: {
        title?: string;
        item_type?: string;
        show_price?: boolean;
        show_whatsapp?: boolean;
    };
    items?: Record<string, Item[]> | null;
}

export default function ItemListSection({ data, items }: ItemListSectionProps) {
    const { clientSettings } = usePage<{
        clientSettings: Record<string, string>;
    }>().props;
    const primaryColor = clientSettings?.primary_color || '#2563eb';
    const itemType = data.item_type || 'product';
    const typeItems = items?.[itemType] || [];

    const formatPrice = (price: string | null) => {
        if (!price) return null;
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(Number(price));
    };

    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        >
            {data.title && (
                <motion.h2
                    variants={staggerItem}
                    className="mb-8 text-center text-3xl font-bold text-gray-900 dark:text-white"
                >
                    {data.title}
                </motion.h2>
            )}

            {typeItems.length === 0 ? (
                <p className="text-center text-gray-500">No items available.</p>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {typeItems.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={staggerItem}
                            className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                        >
                            {item.image ? (
                                <div className="aspect-4/3 overflow-hidden">
                                    <img
                                        src={`/storage/${item.image}`}
                                        alt={item.title}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                </div>
                            ) : (
                                <div
                                    className="flex aspect-4/3 items-center justify-center text-4xl font-bold text-white/80"
                                    style={{
                                        background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}aa)`,
                                    }}
                                >
                                    {item.title.charAt(0)}
                                </div>
                            )}

                            <div className="p-5">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {item.title}
                                </h3>
                                {item.description && (
                                    <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                                        {item.description}
                                    </p>
                                )}

                                <div className="mt-4 flex items-center justify-between">
                                    {data.show_price && item.price && (
                                        <span
                                            className="text-lg font-bold"
                                            style={{ color: primaryColor }}
                                        >
                                            {formatPrice(item.price)}
                                        </span>
                                    )}

                                    {data.show_whatsapp &&
                                        clientSettings?.whatsapp_number && (
                                            <a
                                                href={
                                                    generateWhatsAppOrderUrl(
                                                        clientSettings,
                                                        item.title,
                                                        item.price,
                                                    ) ?? '#'
                                                }
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105"
                                                style={{
                                                    backgroundColor: '#25D366',
                                                }}
                                            >
                                                <MessageCircle className="h-4 w-4" />
                                                Order
                                            </a>
                                        )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </motion.section>
    );
}
