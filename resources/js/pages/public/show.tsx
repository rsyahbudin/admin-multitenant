import { Head, usePage } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import SectionRenderer from '@/components/public/SectionRenderer';
import type { Page, Section, Item, PageProps } from '@/types';

interface ShowPageProps extends PageProps {
    page: Page;
    items: Record<string, Item[]> | null;
    navigation: { slug: string; title: string }[];
    seo: {
        title: string;
        description: string;
    };
}

export default function PublicShow() {
    const { page, items, navigation, seo } = usePage<ShowPageProps>().props;

    return (
        <PublicLayout navigation={navigation}>
            <Head>
                <title>{seo.title}</title>
                <meta name="description" content={seo.description} />
                <meta property="og:title" content={seo.title} />
                <meta property="og:description" content={seo.description} />
            </Head>

            <SectionRenderer sections={page.sections || []} items={items} />
        </PublicLayout>
    );
}
