export interface Client {
    id: number;
    name: string;
    domain: string;
    status: 'active' | 'inactive';
    created_at: string;
    updated_at: string;
}

export interface Page {
    id: number;
    client_id: number;
    slug: string;
    title: string;
    meta_title: string | null;
    meta_description: string | null;
    status: 'draft' | 'published';
    sections?: Section[];
    sections_count?: number;
    created_at: string;
    updated_at: string;
}

export interface Section {
    id: number;
    client_id: number;
    page_id: number;
    type: SectionType;
    data: Record<string, any>;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export type SectionType = 'hero' | 'text' | 'gallery' | 'item_list' | 'testimonial' | 'contact';

export interface Item {
    id: number;
    client_id: number;
    type: ItemType;
    title: string;
    description: string | null;
    price: string | null;
    image: string | null;
    extra_data: Record<string, any> | null;
    created_at: string;
    updated_at: string;
}

export type ItemType = 'product' | 'menu' | 'travel_package' | 'portfolio';

export interface Setting {
    key: string;
    value: string | null;
}

export interface ContactMessage {
    id: number;
    client_id: number;
    name: string;
    email: string | null;
    phone: string | null;
    message: string;
    is_read: boolean;
    created_at: string;
    updated_at: string;
}

export interface SettingKeyConfig {
    label: string;
    type: 'text' | 'email' | 'url' | 'textarea' | 'color';
}

export interface PaginatedData<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: Array<{
        url: string | null;
        label: string;
        active: boolean;
    }>;
}

export interface DashboardStats {
    total_pages: number;
    published_pages: number;
    total_items: number;
    unread_messages: number;
}
