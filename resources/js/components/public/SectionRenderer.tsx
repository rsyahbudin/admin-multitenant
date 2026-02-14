import type { Section, Item } from '@/types';
import HeroSection from './sections/HeroSection';
import TextSection from './sections/TextSection';
import GallerySection from './sections/GallerySection';
import ItemListSection from './sections/ItemListSection';
import TestimonialSection from './sections/TestimonialSection';
import ContactSection from './sections/ContactSection';

/**
 * Dynamic section component mapper.
 *
 * Maps section type strings to their React components.
 * This is the core of the template system — to add a new section type,
 * simply add a new component and register it here.
 */
const SECTION_MAP: Record<string, React.ComponentType<any>> = {
    hero: HeroSection,
    text: TextSection,
    gallery: GallerySection,
    item_list: ItemListSection,
    testimonial: TestimonialSection,
    contact: ContactSection,
};

interface SectionRendererProps {
    sections: Section[];
    items?: Record<string, Item[]> | null;
}

export default function SectionRenderer({
    sections,
    items,
}: SectionRendererProps) {
    return (
        <>
            {sections.map((section) => {
                const Component = SECTION_MAP[section.type];

                if (!Component) {
                    if (import.meta.env.DEV) {
                        return (
                            <div
                                key={section.id}
                                className="mx-auto max-w-7xl px-4 py-8 text-center text-yellow-600"
                            >
                                Unknown section type:{' '}
                                <code>{section.type}</code>
                            </div>
                        );
                    }
                    return null;
                }

                return (
                    <Component
                        key={section.id}
                        data={section.data}
                        items={items}
                    />
                );
            })}
        </>
    );
}
