import { Head, Link, router, usePage } from '@inertiajs/react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import type { BreadcrumbItem, Item, PaginatedData } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Items', href: '/admin/items' },
];

export default function ItemsIndex() {
    const { items, currentType, itemTypes } = usePage<{
        items: PaginatedData<Item>;
        currentType: string | null;
        itemTypes: string[];
    }>().props;

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this item?')) {
            router.delete(`/admin/items/${id}`);
        }
    };

    const formatPrice = (price: string | null) => {
        if (!price) return '-';
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(price));
    };

    const typeLabel = (type: string) => type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Items" />
            <div className="flex h-full flex-1 flex-col gap-4 p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Items</h1>
                    <Button asChild>
                        <Link href="/admin/items/create">
                            <Plus className="mr-2 h-4 w-4" />
                            Add Item
                        </Link>
                    </Button>
                </div>

                {/* Type Filter */}
                <div className="flex gap-2">
                    <Button
                        variant={!currentType ? 'default' : 'outline'}
                        size="sm"
                        asChild
                    >
                        <Link href="/admin/items">All</Link>
                    </Button>
                    {itemTypes.map((type) => (
                        <Button
                            key={type}
                            variant={currentType === type ? 'default' : 'outline'}
                            size="sm"
                            asChild
                        >
                            <Link href={`/admin/items?type=${type}`}>{typeLabel(type)}</Link>
                        </Button>
                    ))}
                </div>

                <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b text-left text-sm text-muted-foreground">
                                <th className="px-4 py-3 font-medium">Image</th>
                                <th className="px-4 py-3 font-medium">Title</th>
                                <th className="px-4 py-3 font-medium">Type</th>
                                <th className="px-4 py-3 font-medium">Price</th>
                                <th className="px-4 py-3 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">
                                        No items yet.
                                    </td>
                                </tr>
                            ) : (
                                items.data.map((item) => (
                                    <tr key={item.id} className="border-b last:border-0">
                                        <td className="px-4 py-3">
                                            {item.image ? (
                                                <img
                                                    src={`/storage/${item.image}`}
                                                    alt={item.title}
                                                    className="h-10 w-10 rounded object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-10 w-10 items-center justify-center rounded bg-muted text-xs text-muted-foreground">
                                                    N/A
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div>
                                                <span className="font-medium">{item.title}</span>
                                                {item.description && (
                                                    <p className="line-clamp-1 text-sm text-muted-foreground">{item.description}</p>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="inline-flex rounded-full border px-2 py-1 text-xs font-medium">
                                                {typeLabel(item.type)}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-sm">{formatPrice(item.price)}</td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button variant="ghost" size="sm" asChild>
                                                    <Link href={`/admin/items/${item.id}/edit`}>
                                                        <Edit className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                                <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)}>
                                                    <Trash2 className="h-4 w-4 text-red-500" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
