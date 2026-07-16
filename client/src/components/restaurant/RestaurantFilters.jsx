import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { CUISINES } from "../../utils/constants";

export default function RestaurantFilters({ filters, onChange, onClear }) {
  const hasActiveFilters = filters.search || filters.cuisine || filters.location;

  return (
    <div className="card-surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
        <input
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          placeholder="Search restaurants by name..."
          className="input-field pl-10"
        />
      </div>

      <div className="relative sm:w-48">
        <SlidersHorizontal size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
        <select
          value={filters.cuisine}
          onChange={(e) => onChange({ ...filters, cuisine: e.target.value })}
          className="input-field appearance-none bg-white pl-10"
        >
          <option value="">All cuisines</option>
          {CUISINES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="relative sm:w-48">
        <MapPin size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
        <input
          value={filters.location}
          onChange={(e) => onChange({ ...filters, location: e.target.value })}
          placeholder="Location"
          className="input-field pl-10"
        />
      </div>

      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-medium text-ink-500 hover:bg-ink-100 hover:text-ink-800"
        >
          <X size={14} /> Clear
        </button>
      )}
    </div>
  );
}
