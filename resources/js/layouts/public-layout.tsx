import { Link, usePage } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import { fadeIn } from '@/lib/animation';
import type { ReactNode } from 'react';

interface PublicLayoutProps {
    children: ReactNode;
    navigation?: { slug: string; title: string }[];
}

export default function PublicLayout({ children, navigation = [] }: PublicLayoutProps) {
    const { clientSettings, whatsappUrl, currentClient } = usePage<{
        clientSettings: Record<string, string>;
        whatsappUrl: string | null;
        currentClient: { id: number; name: string; domain: string } | null;
    }>().props;

    const businessName = clientSettings?.business_name || currentClient?.name || 'Company';
    const primaryColor = clientSettings?.primary_color || '#2563eb';

    return (
        <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
            {/* Header */}
            <motion.header
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80"
            >
                <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                    <Link href="/" className="flex items-center gap-3">
                        {clientSettings?.logo ? (
                            <img src={clientSettings.logo} alt={businessName} className="h-8 w-auto" />
                        ) : null}
                        <span className="text-xl font-bold" style={{ color: primaryColor }}>
                            {businessName}
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-1 md:flex">
                        {navigation.map((page) => (
                            <Link
                                key={page.slug}
                                href={`/${page.slug === 'home' ? '' : page.slug}`}
                                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                            >
                                {page.title}
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile menu toggle - simple links */}
                    <div className="flex items-center gap-2 md:hidden">
                        {whatsappUrl && (
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white"
                                style={{ backgroundColor: '#25D366' }}
                            >
                                <MessageCircle className="h-5 w-5" />
                            </a>
                        )}
                    </div>
                </div>

                {/* Mobile Navigation */}
                <div className="border-t border-gray-100 md:hidden dark:border-gray-800">
                    <div className="flex flex-wrap gap-1 px-4 py-2">
                        {navigation.map((page) => (
                            <Link
                                key={page.slug}
                                href={`/${page.slug === 'home' ? '' : page.slug}`}
                                className="rounded-md px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-400"
                            >
                                {page.title}
                            </Link>
                        ))}
                    </div>
                </div>
            </motion.header>

            {/* Main Content */}
            <AnimatePresence mode="wait">
                <main>{children}</main>
            </AnimatePresence>

            {/* Floating WhatsApp Button */}
            {whatsappUrl && (
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110"
                    style={{ backgroundColor: '#25D366' }}
                    title="Chat on WhatsApp"
                >
                    <MessageCircle className="h-7 w-7 text-white" />
                </a>
            )}

            {/* Footer */}
            <footer className="border-t border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid gap-8 md:grid-cols-3">
                        {/* Business Info */}
                        <div>
                            <h3 className="text-lg font-bold" style={{ color: primaryColor }}>
                                {businessName}
                            </h3>
                            {clientSettings?.tagline && (
                                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{clientSettings.tagline}</p>
                            )}
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <h4 className="font-semibold">Contact</h4>
                            {clientSettings?.email && (
                                <a href={`mailto:${clientSettings.email}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400">
                                    <Mail className="h-4 w-4" />
                                    {clientSettings.email}
                                </a>
                            )}
                            {clientSettings?.phone && (
                                <a href={`tel:${clientSettings.phone}`} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400">
                                    <Phone className="h-4 w-4" />
                                    {clientSettings.phone}
                                </a>
                            )}
                            {clientSettings?.address && (
                                <p className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                                    {clientSettings.address}
                                </p>
                            )}
                        </div>

                        {/* Social Links & Hours */}
                        <div className="space-y-3">
                            {clientSettings?.operating_hours && (
                                <>
                                    <h4 className="font-semibold">Hours</h4>
                                    <p className="whitespace-pre-line text-sm text-gray-600 dark:text-gray-400">
                                        {clientSettings.operating_hours}
                                    </p>
                                </>
                            )}

                            <div className="flex gap-3 pt-2">
                                {clientSettings?.facebook_url && (
                                    <a href={clientSettings.facebook_url} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-blue-600">
                                        <Facebook className="h-5 w-5" />
                                    </a>
                                )}
                                {clientSettings?.instagram_url && (
                                    <a href={clientSettings.instagram_url} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-pink-600">
                                        <Instagram className="h-5 w-5" />
                                    </a>
                                )}
                                {clientSettings?.youtube_url && (
                                    <a href={clientSettings.youtube_url} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-600">
                                        <Youtube className="h-5 w-5" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 dark:border-gray-700">
                        {clientSettings?.footer_text || `© ${new Date().getFullYear()} ${businessName}. All rights reserved.`}
                    </div>
                </div>
            </footer>
        </div>
    );
}
