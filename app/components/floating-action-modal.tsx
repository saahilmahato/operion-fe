import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type FloatingActionPosition =
    | "bottom-right"
    | "bottom-left"
    | "top-right"
    | "top-left";

type FloatingActionModalProps = {
    title: string;
    children: ReactNode;
    position?: FloatingActionPosition;
    buttonLabel?: string;
};

const positionClasses: Record<FloatingActionPosition, string> = {
    "bottom-right": "bottom-6 right-6",
    "bottom-left": "bottom-6 left-6",
    "top-right": "top-6 right-6",
    "top-left": "top-6 left-6",
};

export function FloatingActionModal({
    title,
    children,
    position = "bottom-right",
    buttonLabel = "Open dialog",
}: FloatingActionModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    return (
        <>
            <button
                type="button"
                aria-label={buttonLabel}
                onClick={() => setIsOpen(true)}
                className={`fixed z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-accent-hover focus:outline-none focus:shadow-(--ui-focus-ring) active:translate-y-0 ${positionClasses[position]}`}
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-7 w-7"
                >
                    <path
                        d="M12 5v14M5 12h14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                </svg>
            </button>

            {isOpen && (
                <dialog
                    ref={dialogRef}
                    aria-labelledby={titleId}
                    onClose={() => setIsOpen(false)}
                    onClick={(event) => {
                        if (event.target === event.currentTarget) {
                            setIsOpen(false);
                        }
                    }}
                    className="fixed inset-0 m-0 flex h-dvh w-screen max-h-none max-w-none items-center justify-center border-0 bg-transparent p-4 backdrop:bg-black/60"
                >
                    <section className="w-full max-w-lg rounded-2xl border border-border bg-surface p-6 text-text shadow-2xl sm:p-8">
                        <div className="mb-6 flex items-start justify-between gap-4">
                            <h2 id={titleId} className="text-xl font-semibold">
                                {title}
                            </h2>
                            <button
                                type="button"
                                aria-label="Close dialog"
                                onClick={() => setIsOpen(false)}
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-muted transition hover:bg-surface-muted hover:text-text focus:outline-none focus:shadow-(--ui-focus-ring)"
                            >
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    className="h-5 w-5"
                                >
                                    <path
                                        d="m6 6 12 12M18 6 6 18"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </button>
                        </div>
                        {children}
                    </section>
                </dialog>
            )}
        </>
    );
}
