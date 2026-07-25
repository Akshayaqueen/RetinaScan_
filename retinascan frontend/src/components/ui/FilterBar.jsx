import { Filter } from "lucide-react";

export default function FilterBar({ filters, activeFilter, onFilterChange }) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <Filter size={16} className="text-gray-400" />
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => onFilterChange(f.value)}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
            activeFilter === f.value
              ? "bg-blue-600 text-white shadow-sm"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
