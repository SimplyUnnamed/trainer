import type { ComponentProps } from 'react';

const variants = {
    primary: 'bg-primary text-white enabled:hover:bg-primary-deep',
    highlight: 'bg-highlight text-primary-deep enabled:hover:bg-highlight-light',
    outline: 'bg-white text-primary inset-ring-2 inset-ring-primary enabled:hover:bg-primary-tint',
};

interface Props extends ComponentProps<'button'> {
    variant?: keyof typeof variants;
}

export default function Button({ variant = 'primary', type = 'button', className = '', ...props }: Props) {
    return (
        <button
            type={type}
            className={`rounded-xl px-5 pt-3 pb-2.5 font-bold transition-colors disabled:cursor-not-allowed disabled:bg-line disabled:text-muted disabled:inset-ring-0 ${variants[variant]} ${className}`}
            {...props}
        />
    );
}
