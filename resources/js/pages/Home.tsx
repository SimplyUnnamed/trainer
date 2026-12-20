import { Head, usePage } from '@inertiajs/react';

import AppLayout from '@/layouts/AppLayout';
import type { SharedProps } from '@/types';

export default function Home() {
    const { user } = usePage<SharedProps>().props.auth;

    return (
        <AppLayout>
            <Head title="Home" />
            <h1 className="text-3xl font-extrabold text-balance">Welcome, {user?.name}</h1>
        </AppLayout>
    );
}
