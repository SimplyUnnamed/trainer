import type { ComponentProps } from 'react';

interface Props extends ComponentProps<'input'> {
    label: string;
    error?: string;
}

export default function TextField({ label, error, ...props }: Props) {
    return (
        <label className="grid gap-1.5 font-bold">
            {label}
            <input
                aria-invalid={error ? true : undefined}
                className="w-full rounded-xl border-2 border-edge bg-white px-4 pt-3 pb-2.5 font-normal focus:border-primary aria-invalid:border-wrong"
                {...props}
            />
            {error && <span className="text-sm text-wrong">{error}</span>}
        </label>
    );
}
