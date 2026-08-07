export default function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow ? (
          <div className="eyebrow-label mb-2 text-xs font-semibold text-zinc-500">
            {eyebrow}
          </div>
        ) : null}
        <h2 className="font-display text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-black">
          {title}
        </h2>
        {description ? <p className="mt-2 max-w-3xl text-sm leading-6 text-zinc-600">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
