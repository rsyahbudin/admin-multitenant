import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, viewportOnce } from '@/lib/animation';
import { useState } from 'react';

interface GallerySectionProps {
    data: {
        title?: string;
        images?: string[];
    };
}

export default function GallerySection({ data }: GallerySectionProps) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    if (!data.images || data.images.length === 0) {
        return (
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                {data.title && (
                    <h2 className="mb-6 text-3xl font-bold text-gray-900 dark:text-white">
                        {data.title}
                    </h2>
                )}
                <p className="text-gray-500 dark:text-gray-400">
                    No images added yet.
                </p>
            </section>
        );
    }

    return (
        <>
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
                        className="mb-8 text-3xl font-bold text-gray-900 dark:text-white"
                    >
                        {data.title}
                    </motion.h2>
                )}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {data.images.map((src, idx) => (
                        <motion.div
                            key={idx}
                            variants={staggerItem}
                            className="group cursor-pointer overflow-hidden rounded-xl"
                            onClick={() => setSelectedImage(src)}
                        >
                            <img
                                src={src}
                                alt={`Gallery image ${idx + 1}`}
                                className="aspect-4/3 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                loading="lazy"
                            />
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Lightbox */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <img
                        src={selectedImage}
                        alt="Gallery preview"
                        className="max-h-[90vh] max-w-[90vw] rounded-lg object-contain"
                    />
                </div>
            )}
        </>
    );
}
