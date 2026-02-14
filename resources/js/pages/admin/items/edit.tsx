import { Head, useForm, Link, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { BreadcrumbItem, Item } from '@/types';

export default function EditItem() {
    const { item, itemTypes } = usePage<{ item: Item; itemTypes: string[] }>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Items', href: '/admin/items' },
        { title: item.title, href: `/admin/items/${item.id}/edit` },
    ];

    const { data, setData, post, processing, errors } = useForm<{
        _method: string;
        type: string;
        title: string;
        description: string;
        price: string;
        image: File | null;
    }>({
        _method: 'PUT',
        type: item.type,
        title: item.title,
        description: item.description ?? '',
        price: item.price ?? '',
        image: null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(`/admin/items/${item.id}`, {
            forceFormData: true,
        });
    };

    const typeLabel = (type: string) => type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit: ${item.title}`} />
            <div className="flex h-full flex-1 flex-col gap-4 p-6">
                <h1 className="text-2xl font-bold">Edit Item</h1>

                <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="type">Type *</Label>
                        <select
                            id="type"
                            value={data.type}
                            onChange={(e) => setData('type', e.target.value)}
                            className="border-input bg-background ring-offset-background focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                        >
                            {itemTypes.map((type) => (
                                <option key={type} value={type}>{typeLabel(type)}</option>
                            ))}
                        </select>
                    </div>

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
                        <Label htmlFor="description">Description</Label>
                        <textarea
                            id="description"
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                            rows={3}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="price">Price (IDR)</Label>
                        <Input
                            id="price"
                            type="number"
                            value={data.price}
                            onChange={(e) => setData('price', e.target.value)}
                        />
                    </div>

                    {item.image && (
                        <div className="space-y-2">
                            <Label>Current Image</Label>
                            <img
                                src={`/storage/${item.image}`}
                                alt={item.title}
                                className="h-32 w-32 rounded-lg object-cover"
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <Label htmlFor="image">New Image (optional)</Label>
                        <Input
                            id="image"
                            type="file"
                            accept="image/*"
                            onChange={(e) => setData('image', e.target.files?.[0] ?? null)}
                        />
                    </div>

                    <div className="flex gap-3">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving...' : 'Save Item'}
                        </Button>
                        <Button variant="outline" asChild>
                            <Link href="/admin/items">Cancel</Link>
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
