import type { ComponentProps } from 'react';

export default function Card({ className = '', ...props }: ComponentProps<'div'>) {
    return <div className={`rounded-2xl border-2 border-line bg-white p-5 ${className}`} {...props} />;
}
