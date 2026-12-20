import type { ReactNode } from 'react';

const tones = {
    neutral: 'bg-primary-tint text-primary',
    active: 'bg-highlight text-primary-deep',
    right: 'bg-right-tint text-right',
    wrong: 'bg-wrong-tint text-wrong',
};

interface Props {
    tone?: keyof typeof tones;
    children: ReactNode;
}

export default function StatusLabel({ tone = 'neutral', children }: Props) {
    return (
        <span
            className={`inline-block rounded-lg px-2.5 pt-1.5 pb-0.5 text-sm font-bold whitespace-nowrap ${tones[tone]}`}
        >
            {children}
        </span>
    );
}
