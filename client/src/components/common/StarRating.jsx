import { Star } from "lucide-react";

export default function StarRating({ value = 0, size = 14, interactive = false, onChange }) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="inline-flex items-center gap-0.5">
      {stars.map((s) => (
        <button
          type="button"
          key={s}
          disabled={!interactive}
          onClick={() => onChange?.(s)}
          className={interactive ? "cursor-pointer" : "cursor-default"}
        >
          <Star
            size={size}
            className={s <= Math.round(value) ? "fill-gold-400 text-gold-400" : "fill-ink-100 text-ink-200"}
          />
        </button>
      ))}
    </div>
  );
}
