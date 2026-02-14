import { Link, usePage } from '@inertiajs/react';
import {
    BookOpen,
    FileText,
    LayoutGrid,
    MessageSquare,
    Package,
    Settings,
    Folder,
} from 'lucide-react';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import type { NavItem } from '@/types';
import AppLogo from './app-logo';

const useNavItems = () => {
    const { url } = usePage();
    const query = new URLSearchParams(url.split('?')[1]);
    const tenant = query.get('tenant');
    const queryString = tenant ? `?tenant=${tenant}` : '';

    return [
        {
            title: 'Dashboard',
            href: `/admin/dashboard${queryString}`,
            icon: LayoutGrid,
        },
        {
            title: 'Pages',
            href: `/admin/pages${queryString}`,
            icon: FileText,
        },
        {
            title: 'Items',
            href: `/admin/items${queryString}`,
            icon: Package,
        },
        {
            title: 'Messages',
            href: `/admin/contact-messages${queryString}`,
            icon: MessageSquare,
        },
        {
            title: 'Settings',
            href: `/admin/settings${queryString}`,
            icon: Settings,
        },
    ];
};

const footerNavItems: NavItem[] = [
    {
        title: 'View Site',
        href: '/',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const mainNavItems = useNavItems();
    const { currentClient } = usePage<{
        currentClient: { name: string } | null;
    }>().props;

    // Calculate logo href safely
    const { url } = usePage();
    const query = new URLSearchParams(url.split('?')[1]);
    const tenant = query.get('tenant');
    const logoHref = `/admin/dashboard${tenant ? `?tenant=${tenant}` : ''}`;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={logoHref} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
