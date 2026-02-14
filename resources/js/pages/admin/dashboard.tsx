import { Head, usePage } from '@inertiajs/react';
import { FileText, Package, MessageSquare, Eye } from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem, DashboardStats, ContactMessage } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
];

interface DashboardProps {
    stats: DashboardStats;
    recent_messages: ContactMessage[];
}

export default function Dashboard() {
    const { stats, recent_messages } = usePage<{ stats: DashboardStats; recent_messages: ContactMessage[] }>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Stats Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <StatsCard
                        title="Total Pages"
                        value={stats.total_pages}
                        icon={<FileText className="h-5 w-5 text-blue-500" />}
                        description={`${stats.published_pages} published`}
                    />
                    <StatsCard
                        title="Total Items"
                        value={stats.total_items}
                        icon={<Package className="h-5 w-5 text-green-500" />}
                        description="Products, menus, etc."
                    />
                    <StatsCard
                        title="Unread Messages"
                        value={stats.unread_messages}
                        icon={<MessageSquare className="h-5 w-5 text-orange-500" />}
                        description="Pending contact messages"
                    />
                    <StatsCard
                        title="Published Pages"
                        value={stats.published_pages}
                        icon={<Eye className="h-5 w-5 text-purple-500" />}
                        description="Live on your site"
                    />
                </div>

                {/* Recent Messages */}
                <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                    <h2 className="mb-4 text-lg font-semibold">Recent Messages</h2>
                    {recent_messages.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No messages yet.</p>
                    ) : (
                        <div className="space-y-3">
                            {recent_messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`rounded-lg border p-4 ${!msg.is_read ? 'border-blue-200 bg-blue-50/50 dark:border-blue-900 dark:bg-blue-950/30' : ''}`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">{msg.name}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {new Date(msg.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{msg.message}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

function StatsCard({
    title,
    value,
    icon,
    description,
}: {
    title: string;
    value: number;
    icon: React.ReactNode;
    description: string;
}) {
    return (
        <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">{title}</span>
                {icon}
            </div>
            <p className="mt-2 text-3xl font-bold">{value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        </div>
    );
}
