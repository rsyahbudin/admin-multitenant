import { motion } from 'framer-motion';
import { slideUp, viewportOnce } from '@/lib/animation';

interface HeroSectionProps {
    data: {
        title?: string;
        subtitle?: string;
        cta_text?: string;
        cta_link?: string;
        background_image?: string | null;
    };
}

export default function HeroSection({ data }: HeroSectionProps) {
    const primaryColor =
        (window as any).__clientSettings?.primary_color || '#2563eb';

    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={slideUp}
            className="relative flex min-h-[60vh] items-center justify-center overflow-hidden"
            style={{
                background: data.background_image
                    ? `url(${data.background_image}) center/cover no-repeat`
                    : `linear-gradient(135deg, ${primaryColor}15 0%, ${primaryColor}05 100%)`,
            }}
        >
            {data.background_image && (
                <div className="absolute inset-0 bg-black/40" />
            )}
            <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center">
                {data.title && (
                    <motion.h1
                        variants={slideUp}
                        className={`text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl ${
                            data.background_image
                                ? 'text-white'
                                : 'text-gray-900 dark:text-white'
                        }`}
                    >
                        {data.title}
                    </motion.h1>
                )}
                {data.subtitle && (
                    <motion.p
                        variants={slideUp}
                        className={`mx-auto mt-6 max-w-2xl text-lg sm:text-xl ${
                            data.background_image
                                ? 'text-gray-200'
                                : 'text-gray-600 dark:text-gray-400'
                        }`}
                    >
                        {data.subtitle}
                    </motion.p>
                )}
                {data.cta_text && (
                    <motion.div variants={slideUp} className="mt-8">
                        <a
                            href={data.cta_link || '#'}
                            className="inline-flex items-center rounded-full px-8 py-3 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105"
                            style={{ backgroundColor: primaryColor }}
                        >
                            {data.cta_text}
                        </a>
                    </motion.div>
                )}
            </div>
        </motion.section>
    );
}
