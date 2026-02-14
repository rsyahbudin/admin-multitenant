import { Head, router, usePage } from '@inertiajs/react';
import { Check, Trash2, Mail, Phone } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import type { BreadcrumbItem, ContactMessage, PaginatedData } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Messages', href: '/admin/contact-messages' },
];

export default function ContactMessages() {
    const { messages } = usePage<{ messages: PaginatedData<ContactMessage> }>().props;

    const handleMarkRead = (id: number) => {
        router.put(`/admin/contact-messages/${id}/read`);
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this message?')) {
            router.delete(`/admin/contact-messages/${id}`);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Contact Messages" />
            <div className="flex h-full flex-1 flex-col gap-4 p-6">
                <h1 className="text-2xl font-bold">Contact Messages</h1>

                {messages.data.length === 0 ? (
                    <div className="rounded-xl border border-sidebar-border/70 p-12 text-center dark:border-sidebar-border">
                        <p className="text-muted-foreground">No messages yet.</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {messages.data.map((msg) => (
                            <div
                                key={msg.id}
                                className={`rounded-xl border p-5 transition-colors ${
                                    !msg.is_read
                                        ? 'border-blue-200 bg-blue-50/50 dark:border-blue-900 dark:bg-blue-950/30'
                                        : 'border-sidebar-border/70 dark:border-sidebar-border'
                                }`}
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3">
                                            <h3 className="font-semibold">{msg.name}</h3>
                                            {!msg.is_read && (
                                                <span className="inline-flex rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-900/50 dark:text-blue-400">
                                                    New
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-1 flex flex-wrap gap-3 text-sm text-muted-foreground">
                                            {msg.email && (
                                                <span className="flex items-center gap-1">
                                                    <Mail className="h-3 w-3" />
                                                    {msg.email}
                                                </span>
                                            )}
                                            {msg.phone && (
                                                <span className="flex items-center gap-1">
                                                    <Phone className="h-3 w-3" />
                                                    {msg.phone}
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-3 text-sm leading-relaxed">{msg.message}</p>
                                        <p className="mt-2 text-xs text-muted-foreground">
                                            {new Date(msg.created_at).toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="flex gap-1">
                                        {!msg.is_read && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleMarkRead(msg.id)}
                                                title="Mark as read"
                                            >
                                                <Check className="h-4 w-4 text-green-500" />
                                            </Button>
                                        )}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleDelete(msg.id)}
                                            title="Delete"
                                        >
                                            <Trash2 className="h-4 w-4 text-red-500" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
