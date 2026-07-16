export function Field({ label, error, hint, children, required }) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-ink-800">
          {label} {required && <span className="text-ember-500">*</span>}
        </span>
      )}
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-ink-400">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

export function Input({ className = "", error, ...props }) {
  return (
    <input
      className={`input-field ${error ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""} ${className}`}
      {...props}
    />
  );
}

export function Textarea({ className = "", error, rows = 4, ...props }) {
  return (
    <textarea
      rows={rows}
      className={`input-field resize-none ${error ? "border-red-300 focus:border-red-400 focus:ring-red-100" : ""} ${className}`}
      {...props}
    />
  );
}

export function Select({ className = "", error, children, ...props }) {
  return (
    <select
      className={`input-field appearance-none bg-white ${error ? "border-red-300" : ""} ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
