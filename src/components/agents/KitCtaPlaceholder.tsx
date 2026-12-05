const btnDisabled =
  "inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-full bg-[color:var(--gold)] px-6 py-3 text-center text-sm font-semibold text-[#08111d] opacity-70";

export default function KitCtaPlaceholder({
  className,
  note = true,
  label = "Get the $99 kit — checkout not open",
}: {
  className?: string;
  note?: boolean;
  label?: string;
}) {
  return (
    <div className="flex flex-col items-start gap-2">
      <button type="button" disabled aria-disabled="true" className={className ?? btnDisabled}>
        {label}
      </button>
      {note ? (
        <p className="text-xs text-[color:var(--text-muted)]">
          Placeholder button. No payment link is attached. Kit checkout is not open.
        </p>
      ) : null}
    </div>
  );
}
