import { Link, usePage } from '@inertiajs/react';
import { type ReactNode, useSyncExternalStore } from 'react';

import Logo from '@/components/Logo';
import type { SharedProps } from '@/types';

interface Props {
    children: ReactNode;
}

const links = [
    { href: '/exercises', label: 'Exercises', icon: <ExercisesIcon /> },
    { href: '/leaderboard', label: 'Leaderboard', icon: <LeaderboardIcon /> },
];

export default function AppLayout({ children }: Props) {
    const { url, props } = usePage<SharedProps>();
    const { user } = props.auth;
    const [collapsed, setCollapsed] = useCollapsed();
    const item =
        'group relative flex items-center justify-center gap-3 rounded-xl px-3.5 pt-3 pb-2.5 font-semibold transition-colors';
    const alignment = collapsed ? '' : 'md:justify-start';

    return (
        <div className="min-h-screen bg-ground text-ink md:flex">
            <aside
                className={`z-10 grid grid-cols-2 items-center gap-1.5 bg-primary px-4 py-3.5 text-white md:sticky md:top-0 md:flex md:h-screen md:shrink-0 md:flex-col md:items-stretch md:py-6 md:transition-[width] md:motion-reduce:transition-none ${
                    collapsed ? 'md:w-22' : 'md:w-58'
                }`}
            >
                <div className={`md:mb-6 ${collapsed ? 'md:self-center' : 'md:ml-2'}`}>
                    <Logo compact={collapsed} />
                </div>

                <nav
                    aria-label="Main"
                    className="order-last col-span-2 grid grid-cols-2 gap-1.5 md:order-none md:flex md:flex-col"
                >
                    {links.map(({ href, label, icon }) => {
                        const current = url.split('?')[0] === href || url.startsWith(`${href}/`);

                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={current ? 'page' : undefined}
                                className={`${item} ${alignment} ${current ? 'bg-white text-primary' : 'hover:bg-white/12'}`}
                            >
                                {icon}
                                <SidebarLabel collapsed={collapsed}>{label}</SidebarLabel>
                            </Link>
                        );
                    })}
                </nav>

                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className={`${item} ${alignment} order-last col-span-2 text-primary-soft hover:bg-white/12 md:order-none md:mt-auto`}
                >
                    <LogOutIcon />
                    <SidebarLabel collapsed={collapsed}>Log out</SidebarLabel>
                </Link>

                <button
                    type="button"
                    aria-expanded={!collapsed}
                    onClick={() => setCollapsed(!collapsed)}
                    className={`${item} ${alignment} text-primary-soft hover:bg-white/12 max-md:hidden`}
                >
                    <CollapseIcon className={collapsed ? '-scale-x-100' : ''} />
                    <SidebarLabel collapsed={collapsed}>
                        {collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    </SidebarLabel>
                </button>

                {user && (
                    <div
                        className={`flex items-center gap-3 justify-self-end md:border-t-2 md:border-white/20 md:pt-4 ${
                            collapsed ? 'md:justify-center' : 'md:px-2'
                        }`}
                    >
                        <span
                            aria-hidden="true"
                            className="grid size-9.5 shrink-0 place-items-center rounded-full bg-primary-tint pt-0.5 text-sm font-extrabold text-primary"
                        >
                            {initials(user.name)}
                        </span>
                        <span className={`min-w-0 leading-tight max-md:sr-only ${collapsed ? 'md:sr-only' : ''}`}>
                            <span className="block truncate font-bold">{user.name}</span>
                            {user.company && (
                                <span className="block truncate text-sm text-primary-soft">{user.company}</span>
                            )}
                        </span>
                    </div>
                )}
            </aside>

            <main className="mx-auto w-full max-w-270 min-w-0 px-4 py-6 md:p-8">{children}</main>
        </div>
    );
}

function SidebarLabel({ collapsed, children }: { collapsed: boolean; children: ReactNode }) {
    return (
        <span
            className={
                collapsed
                    ? 'whitespace-nowrap md:pointer-events-none md:absolute md:left-full md:ml-2.5 md:rounded-lg md:bg-ink md:px-3 md:pt-2 md:pb-1 md:text-sm md:text-white md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100'
                    : 'whitespace-nowrap'
            }
        >
            {children}
        </span>
    );
}

const storageKey = 'sidebar-collapsed';
const changeEvent = 'sidebar-collapsed-change';

function useCollapsed() {
    const collapsed = useSyncExternalStore(
        (notify) => {
            window.addEventListener(changeEvent, notify);
            window.addEventListener('storage', notify);

            return () => {
                window.removeEventListener(changeEvent, notify);
                window.removeEventListener('storage', notify);
            };
        },
        () => localStorage.getItem(storageKey) === 'true',
        () => false,
    );

    function setCollapsed(value: boolean) {
        localStorage.setItem(storageKey, String(value));
        window.dispatchEvent(new Event(changeEvent));
    }

    return [collapsed, setCollapsed] as const;
}

function initials(name: string) {
    const words = name.trim().split(/\s+/);

    return [words[0], words.length > 1 ? words[words.length - 1] : '']
        .map((word) => Array.from(word)[0] ?? '')
        .join('')
        .toUpperCase();
}

function Icon({ path, className = '' }: { path: string; className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`-mt-0.5 size-5.5 shrink-0 ${className}`}
        >
            <path d={path} />
        </svg>
    );
}

function ExercisesIcon() {
    return <Icon path="M8 3h8a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4M8.5 9h7M8.5 14h4" />;
}

function LeaderboardIcon() {
    return <Icon path="M5 20v-7M12 20V5M19 20V10" />;
}

function LogOutIcon() {
    return <Icon path="M10 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h3M16 8l4 4-4 4M20 12H10" />;
}

function CollapseIcon({ className }: { className: string }) {
    return <Icon path="M11 6l-6 6 6 6M19 6l-6 6 6 6" className={className} />;
}
