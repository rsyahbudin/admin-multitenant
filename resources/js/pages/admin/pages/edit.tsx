import { Head, useForm, Link, router, usePage } from '@inertiajs/react';
import { Plus, Trash2, GripVertical, ChevronUp, ChevronDown } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { BreadcrumbItem, Page, Section, SectionType } from '@/types';
import { useState } from 'react';

const SECTION_TYPES: { value: SectionType; label: string }[] = [
    { value: 'hero', label: 'Hero Banner' },
    { value: 'text', label: 'Text Content' },
    { value: 'gallery', label: 'Image Gallery' },
    { value: 'item_list', label: 'Item List' },
    { value: 'testimonial', label: 'Testimonials' },
    { value: 'contact', label: 'Contact Form' },
];

export default function EditPage() {
    const { page } = usePage<{ page: Page }>().props;
    const [showAddSection, setShowAddSection] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        title: page.title,
        slug: page.slug,
        meta_title: page.meta_title ?? '',
        meta_description: page.meta_description ?? '',
        status: page.status,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/pages/${page.id}`);
    };

    const handleAddSection = (type: SectionType) => {
        router.post(`/admin/pages/${page.id}/sections`, {
            type,
            data: getDefaultDataForType(type),
        });
        setShowAddSection(false);
    };

    const handleDeleteSection = (sectionId: number) => {
        if (confirm('Delete this section?')) {
            router.delete(`/admin/sections/${sectionId}`);
        }
    };

    const handleUpdateSection = (section: Section, newData: Record<string, any>) => {
        router.put(`/admin/sections/${section.id}`, {
            type: section.type,
            data: newData,
            sort_order: section.sort_order,
        });
    };

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Pages', href: '/admin/pages' },
        { title: page.title, href: `/admin/pages/${page.id}/edit` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit: ${page.title}`} />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Page Details Form */}
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="mb-4 text-lg font-semibold">Page Details</h2>
                    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title *</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                />
                                {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug *</Label>
                                <Input
                                    id="slug"
                                    value={data.slug}
                                    onChange={(e) => setData('slug', e.target.value)}
                                />
                                {errors.slug && <p className="text-sm text-red-500">{errors.slug}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="meta_title">Meta Title (SEO)</Label>
                            <Input
                                id="meta_title"
                                value={data.meta_title}
                                onChange={(e) => setData('meta_title', e.target.value)}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="meta_description">Meta Description (SEO)</Label>
                            <textarea
                                id="meta_description"
                                value={data.meta_description}
                                onChange={(e) => setData('meta_description', e.target.value)}
                                className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                                rows={2}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="status">Status</Label>
                            <select
                                id="status"
                                value={data.status}
                                onChange={(e) => setData('status', e.target.value as 'draft' | 'published')}
                                className="border-input bg-background ring-offset-background focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                            >
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </div>

                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving...' : 'Save Page'}
                        </Button>
                    </form>
                </div>

                {/* Sections Management */}
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-lg font-semibold">Sections ({page.sections?.length ?? 0})</h2>
                        <Button onClick={() => setShowAddSection(!showAddSection)} size="sm">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Section
                        </Button>
                    </div>

                    {/* Add Section Panel */}
                    {showAddSection && (
                        <div className="mb-4 grid gap-2 rounded-lg border bg-muted/50 p-4 md:grid-cols-3">
                            {SECTION_TYPES.map((st) => (
                                <Button
                                    key={st.value}
                                    variant="outline"
                                    className="justify-start"
                                    onClick={() => handleAddSection(st.value)}
                                >
                                    {st.label}
                                </Button>
                            ))}
                        </div>
                    )}

                    {/* Sections List */}
                    <div className="space-y-3">
                        {(!page.sections || page.sections.length === 0) ? (
                            <p className="py-8 text-center text-muted-foreground">
                                No sections yet. Click "Add Section" to get started.
                            </p>
                        ) : (
                            page.sections.map((section) => (
                                <SectionEditor
                                    key={section.id}
                                    section={section}
                                    onDelete={() => handleDeleteSection(section.id)}
                                    onUpdate={(newData) => handleUpdateSection(section, newData)}
                                />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

function SectionEditor({
    section,
    onDelete,
    onUpdate,
}: {
    section: Section;
    onDelete: () => void;
    onUpdate: (data: Record<string, any>) => void;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [editData, setEditData] = useState<Record<string, any>>(section.data || {});

    const sectionLabel = SECTION_TYPES.find((s) => s.value === section.type)?.label ?? section.type;

    return (
        <div className="rounded-lg border">
            <div className="flex items-center justify-between px-4 py-3">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center gap-2 text-sm font-medium"
                >
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    <span className="inline-flex rounded bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                        {sectionLabel}
                    </span>
                    <span className="text-muted-foreground">#{section.sort_order}</span>
                </button>
                <Button variant="ghost" size="sm" onClick={onDelete}>
                    <Trash2 className="h-4 w-4 text-red-500" />
                </Button>
            </div>

            {isOpen && (
                <div className="border-t px-4 py-4">
                    {/* Generic JSON editor for section data */}
                    <div className="space-y-3">
                        {Object.entries(editData).map(([key, value]) => (
                            <div key={key} className="space-y-1">
                                <Label className="text-xs capitalize">{key.replace(/_/g, ' ')}</Label>
                                {typeof value === 'string' ? (
                                    value.length > 100 ? (
                                        <textarea
                                            value={value}
                                            onChange={(e) => setEditData({ ...editData, [key]: e.target.value })}
                                            className="border-input bg-background flex min-h-[60px] w-full rounded-md border px-3 py-2 text-sm"
                                            rows={3}
                                        />
                                    ) : (
                                        <Input
                                            value={value}
                                            onChange={(e) => setEditData({ ...editData, [key]: e.target.value })}
                                        />
                                    )
                                ) : typeof value === 'boolean' ? (
                                    <label className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={value}
                                            onChange={(e) => setEditData({ ...editData, [key]: e.target.checked })}
                                        />
                                        <span className="text-sm">{key.replace(/_/g, ' ')}</span>
                                    </label>
                                ) : (
                                    <textarea
                                        value={JSON.stringify(value, null, 2)}
                                        onChange={(e) => {
                                            try {
                                                setEditData({ ...editData, [key]: JSON.parse(e.target.value) });
                                            } catch {
                                                // Invalid JSON, keep as-is
                                            }
                                        }}
                                        className="border-input bg-background font-mono flex min-h-[60px] w-full rounded-md border px-3 py-2 text-xs"
                                        rows={4}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                    <Button size="sm" className="mt-3" onClick={() => onUpdate(editData)}>
                        Save Section
                    </Button>
                </div>
            )}
        </div>
    );
}

function getDefaultDataForType(type: SectionType): Record<string, any> {
    switch (type) {
        case 'hero':
            return { title: 'Hero Title', subtitle: 'Hero subtitle text', cta_text: 'Learn More', cta_link: '#', background_image: null };
        case 'text':
            return { title: 'Section Title', content: 'Your content here...' };
        case 'gallery':
            return { title: 'Gallery', images: [] };
        case 'item_list':
            return { title: 'Our Products', item_type: 'product', show_price: true, show_whatsapp: true };
        case 'testimonial':
            return { title: 'Testimonials', testimonials: [] };
        case 'contact':
            return { title: 'Contact Us', show_form: true, show_map: true, show_whatsapp: true };
        default:
            return {};
    }
}
