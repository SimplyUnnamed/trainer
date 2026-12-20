import { type ComponentProps, useId } from 'react';

interface Props extends ComponentProps<'input'> {
    label: string;
    error?: string;
}

export default function TextField({ label, error, ...props }: Props) {
    const id = useId();
    const errorId = `${id}-error`;

    return (
        <div className="grid gap-1.5">
            <label htmlFor={id} className="font-bold">
                {label}
            </label>
            <input
                id={id}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className="w-full rounded-xl border-2 border-edge bg-white px-4 pt-3 pb-2.5 focus:border-primary aria-invalid:border-wrong"
                {...props}
            />
            {error && (
                <span id={errorId} className="text-sm font-bold text-wrong">
                    {error}
                </span>
            )}
        </div>
    );
}
