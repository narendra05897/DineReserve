import { initials } from "../../utils/format";

export default function Avatar({ name, url, size = 36 }) {
  if (url) {
    return (
      <img
        src={url}
        alt={name}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div
      className="flex items-center justify-center rounded-full bg-ink-900 font-display font-semibold text-paper"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {initials(name) || "U"}
    </div>
  );
}
