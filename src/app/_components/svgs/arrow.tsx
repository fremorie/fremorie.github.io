const Icon = ({ d }: { d: string }) => (
    <svg
        viewBox="0 0 12 12"
        fill="none"
        className="inline-block size-[0.7em] align-baseline"
        aria-hidden="true"
    >
        <path
            d={d}
            stroke="currentColor"
            strokeWidth={1.25}
        />
    </svg>
);

export const Arrow = () => <Icon d="M2 10 10 2M3 2h7v7" />;

export const ArrowLeft = () => <Icon d="M11.5 6H1M6 1 1 6l5 5" />;

export const ArrowRight = () => <Icon d="M.5 6H11M6 1l5 5-5 5" />;

export const ArrowDown = () => <Icon d="M6 .5V11M1 6l5 5 5-5" />;
