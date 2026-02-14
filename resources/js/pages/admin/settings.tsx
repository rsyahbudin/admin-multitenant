import { Head, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { BreadcrumbItem, SettingKeyConfig } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard' },
    { title: 'Settings', href: '/admin/settings' },
];

export default function SettingsPage() {
    const { settings, settingKeys } = usePage<{
        settings: Record<string, string>;
        settingKeys: Record<string, SettingKeyConfig>;
    }>().props;

    const { data, setData, put, processing } = useForm({
        settings: { ...settings } as Record<string, string>,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put('/admin/settings');
    };

    const updateSetting = (key: string, value: string) => {
        setData('settings', { ...data.settings, [key]: value });
    };

    // Group settings by category
    const groups: Record<string, string[]> = {
        'Business Info': ['business_name', 'tagline', 'logo', 'favicon'],
        'Contact': ['email', 'phone', 'whatsapp_number', 'whatsapp_message_template', 'address', 'google_maps_embed'],
        'Social Media': ['facebook_url', 'instagram_url', 'tiktok_url', 'youtube_url', 'linkedin_url'],
        'Appearance': ['primary_color', 'secondary_color', 'operating_hours', 'footer_text'],
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Settings" />
            <div className="flex h-full flex-1 flex-col gap-4 p-6">
                <h1 className="text-2xl font-bold">Site Settings</h1>

                <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
                    {Object.entries(groups).map(([groupName, keys]) => (
                        <div key={groupName} className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
                            <h2 className="mb-4 text-lg font-semibold">{groupName}</h2>
                            <div className="space-y-4">
                                {keys.map((key) => {
                                    const config = settingKeys[key];
                                    if (!config) return null;

                                    return (
                                        <div key={key} className="space-y-2">
                                            <Label htmlFor={key}>{config.label}</Label>
                                            {config.type === 'textarea' ? (
                                                <textarea
                                                    id={key}
                                                    value={data.settings[key] ?? ''}
                                                    onChange={(e) => updateSetting(key, e.target.value)}
                                                    className="border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex min-h-[80px] w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                                                    rows={3}
                                                />
                                            ) : config.type === 'color' ? (
                                                <div className="flex items-center gap-3">
                                                    <input
                                                        type="color"
                                                        id={key}
                                                        value={data.settings[key] ?? '#000000'}
                                                        onChange={(e) => updateSetting(key, e.target.value)}
                                                        className="h-10 w-14 cursor-pointer rounded border"
                                                    />
                                                    <Input
                                                        value={data.settings[key] ?? ''}
                                                        onChange={(e) => updateSetting(key, e.target.value)}
                                                        className="max-w-32"
                                                        placeholder="#000000"
                                                    />
                                                </div>
                                            ) : (
                                                <Input
                                                    id={key}
                                                    type={config.type}
                                                    value={data.settings[key] ?? ''}
                                                    onChange={(e) => updateSetting(key, e.target.value)}
                                                />
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                    <Button type="submit" disabled={processing} size="lg">
                        {processing ? 'Saving...' : 'Save All Settings'}
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}
