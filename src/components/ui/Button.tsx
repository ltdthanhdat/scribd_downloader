interface ButtonProps {
    id: string;
    onClick: () => void;
    disabled: boolean;
    children: React.ReactNode;
}

export function Button({ id, onClick, disabled, children }: ButtonProps) {
    return (
        <button
            id={id}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
}