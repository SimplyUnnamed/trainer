export interface AnswerOption {
    id: number;
    text: string;
}

interface Props {
    legend: string;
    name: string;
    options: AnswerOption[];
    selected: number[];
    onChange: (selected: number[]) => void;
    multiple?: boolean;
    result?: 'right' | 'wrong';
    disabledIds?: number[];
}

const selectedStyles = {
    pending: 'has-checked:border-primary has-checked:bg-primary-tint',
    right: 'has-checked:border-right has-checked:bg-right-tint',
    wrong: 'has-checked:border-wrong has-checked:bg-wrong-tint',
};

const accents = { pending: 'accent-primary', right: 'accent-right', wrong: 'accent-wrong' };

export default function AnswerOptions({
    legend,
    name,
    options,
    selected,
    onChange,
    multiple = false,
    result,
    disabledIds = [],
}: Props) {
    const state = result ?? 'pending';

    function choose(id: number) {
        if (!multiple) {
            onChange([id]);
        } else if (selected.includes(id)) {
            onChange(selected.filter((other) => other !== id));
        } else {
            onChange([...selected, id]);
        }
    }

    return (
        <fieldset className="min-w-0">
            <legend className="sr-only">{legend}</legend>
            <div className="grid gap-2.5 desktop:grid-cols-[repeat(2,minmax(0,27.5rem))] desktop:gap-answers">
                {options.map((option) => {
                    const ruledOut = disabledIds.includes(option.id);
                    const locked = result !== undefined || ruledOut;

                    return (
                        <label
                            key={option.id}
                            className={`flex items-center gap-3.5 rounded-2xl border-2 px-4.5 py-3.5 text-lg font-semibold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary desktop:py-7 ${selectedStyles[state]} ${
                                ruledOut ? 'border-line bg-ground text-muted line-through' : 'border-edge bg-white'
                            } ${locked ? '' : 'cursor-pointer hover:border-primary'}`}
                        >
                            <input
                                type={multiple ? 'checkbox' : 'radio'}
                                name={name}
                                value={option.id}
                                checked={selected.includes(option.id)}
                                disabled={ruledOut}
                                onChange={() => {
                                    if (!locked) {
                                        choose(option.id);
                                    }
                                }}
                                className={`size-5.5 shrink-0 focus-visible:shadow-none focus-visible:outline-none ${accents[state]}`}
                            />
                            <span className="min-w-0 pt-1 wrap-anywhere">{option.text}</span>
                        </label>
                    );
                })}
            </div>
        </fieldset>
    );
}
