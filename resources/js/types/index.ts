export type * from './auth';
export type * from './navigation';
export type * from './tenant';
export type * from './ui';

export interface PageProps {
    auth: {
        user: {
            name: string;
            email: string;
        };
    };
    [key: string]: any;
}

export interface AuthLayoutProps {
    children: React.ReactNode;
    title?: string;
    description?: string;
}
