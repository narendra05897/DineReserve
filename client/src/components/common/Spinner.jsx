export default function Spinner({ size = 22, className = "" }) {
  return (
    <div
      className={`inline-block animate-spin rounded-full border-2 border-ink-200 border-t-ember-500 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
