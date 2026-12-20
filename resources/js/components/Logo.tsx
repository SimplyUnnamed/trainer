interface Props {
    compact?: boolean;
}

export default function Logo({ compact = false }: Props) {
    return (
        <span className="flex items-center gap-2.5 text-lg font-extrabold whitespace-nowrap">
            <span className="rounded-lg bg-highlight px-2 pt-1.5 pb-0.5 text-primary-deep">IATA</span>
            <span className={`pt-1 ${compact ? 'md:sr-only' : ''}`}>Learn</span>
        </span>
    );
}
