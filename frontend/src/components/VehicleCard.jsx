import { useEffect, useState } from "react";
import ActionButton from "./ActionButton";

export default function VehicleCard({
  type,
  name,
  image,
  description,
  capacity,
  eta,
  price,
  recommended,
  selected,
  onSelect,
}) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [image, type]);

  return (
    <article
      className={[
        "group flex h-full min-w-0 flex-col rounded-[28px] border p-4 transition duration-200",
        selected
          ? "border-[rgba(151,194,77,0.55)] bg-[rgba(151,194,77,0.08)] shadow-[0_0_0_1px_rgba(151,194,77,0.2)_inset,0_22px_56px_-32px_rgba(151,194,77,0.55)]"
          : "border-white/10 bg-white/4 hover:-translate-y-1 hover:border-white/14 hover:bg-white/7",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="text-lg font-bold text-white">{name}</div>
          <div className="mt-2 text-sm leading-6 text-zinc-200">{description}</div>
        </div>
        {recommended ? (
          <span className="shrink-0 self-start rounded-full border border-[rgba(46,219,147,0.28)] bg-[rgba(46,219,147,0.12)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            {recommended}
          </span>
        ) : null}
      </div>

      <div className="mt-4 overflow-hidden rounded-[24px] border border-white/10 bg-[rgba(255,255,255,0.03)]">
        {image && !imageFailed ? (
          <img
            src={image}
            alt={`${name} vehicle`}
            className="h-32 w-full object-cover object-center"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-32 items-center justify-center bg-[radial-gradient(circle_at_top,rgba(46,219,147,0.18),transparent_55%),linear-gradient(180deg,#101216_0%,#0b0d10_100%)] text-3xl font-black tracking-[0.2em] text-white">
            {type.slice(0, 2)}
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Metric label="Capacity" value={capacity} />
        <Metric label="ETA" value={eta} />
        <Metric label="Fare" value={price} />
      </div>

      <ActionButton
        className="mt-4 w-full"
        variant={selected ? "primary" : "secondary"}
        onClick={() => onSelect(type)}
      >
        {selected ? "Selected" : "Choose vehicle"}
      </ActionButton>
    </article>
  );
}

function Metric({ label, value }) {
  return (
    <div className="min-w-0 rounded-[18px] border border-white/10 bg-white/4 px-3 py-3">
      <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-300">
        {label}
      </div>
      <div className="mt-2 break-words text-sm font-semibold text-white">{value}</div>
    </div>
  );
}
