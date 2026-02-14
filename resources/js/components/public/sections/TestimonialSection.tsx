import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { staggerContainer, staggerItem, viewportOnce } from '@/lib/animation';

interface Testimonial {
    name: string;
    text: string;
    rating?: number;
    avatar?: string;
}

interface TestimonialSectionProps {
    data: {
        title?: string;
        testimonials?: Testimonial[];
    };
}

export default function TestimonialSection({ data }: TestimonialSectionProps) {
    const testimonials = data.testimonials || [];

    if (testimonials.length === 0) {
        return null;
    }

    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="bg-gray-50 dark:bg-gray-900"
        >
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                {data.title && (
                    <motion.h2
                        variants={staggerItem}
                        className="mb-10 text-center text-3xl font-bold text-gray-900 dark:text-white"
                    >
                        {data.title}
                    </motion.h2>
                )}

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((testimonial, idx) => (
                        <motion.div
                            key={idx}
                            variants={staggerItem}
                            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                        >
                            {/* Rating Stars */}
                            {testimonial.rating && (
                                <div className="mb-3 flex gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${
                                                i < testimonial.rating!
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'text-gray-300'
                                            }`}
                                        />
                                    ))}
                                </div>
                            )}

                            <p className="text-gray-600 italic dark:text-gray-300">
                                "{testimonial.text}"
                            </p>

                            <div className="mt-4 flex items-center gap-3">
                                {testimonial.avatar ? (
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        className="h-10 w-10 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-sm font-bold text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                )}
                                <span className="font-medium text-gray-900 dark:text-white">
                                    {testimonial.name}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
