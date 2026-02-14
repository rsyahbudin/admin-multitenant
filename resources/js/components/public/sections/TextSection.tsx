import { motion } from 'framer-motion';
import { slideUp, viewportOnce } from '@/lib/animation';

interface TextSectionProps {
    data: {
        title?: string;
        content?: string;
    };
}

export default function TextSection({ data }: TextSectionProps) {
    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={slideUp}
            className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8"
        >
            {data.title && (
                <motion.h2
                    variants={slideUp}
                    className="mb-6 text-3xl font-bold text-gray-900 dark:text-white"
                >
                    {data.title}
                </motion.h2>
            )}
            {data.content && (
                <motion.div
                    variants={slideUp}
                    className="prose prose-lg dark:prose-invert max-w-none text-gray-600 dark:text-gray-300"
                >
                    {data.content.split('\n').map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                    ))}
                </motion.div>
            )}
        </motion.section>
    );
}
