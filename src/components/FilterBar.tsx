import { useState } from "react";

interface FilterBarProps {
  onFilterChange: (filters: {
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
  }) => void;
  locations: string[];
  type: "sale" | "rent";
}

export function FilterBar({ onFilterChange, locations, type }: FilterBarProps) {
  const [filters, setFilters] = useState({
    location: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
  });

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    // Convert to proper types and call parent
    const processedFilters: any = {};
    if (newFilters.location) processedFilters.location = newFilters.location;
    if (newFilters.minPrice) processedFilters.minPrice = parseInt(newFilters.minPrice);
    if (newFilters.maxPrice) processedFilters.maxPrice = parseInt(newFilters.maxPrice);
    if (newFilters.bedrooms) processedFilters.bedrooms = parseInt(newFilters.bedrooms);

    onFilterChange(processedFilters);
  };

  const clearFilters = () => {
    setFilters({
      location: "",
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
    });
    onFilterChange({});
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex flex-wrap gap-4 items-end">
        {/* Location Filter */}
        <div className="flex-1 min-w-48">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleFilterChange("location", e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
          >
            <option value="">All Locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div className="flex-1 min-w-32">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Price {type === "rent" ? "(/month)" : ""}
          </label>
          <input
            type="number"
            value={filters.minPrice}
            onChange={(e) => handleFilterChange("minPrice", e.target.value)}
            placeholder={type === "sale" ? "1,000,000" : "5,000"}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
          />
        </div>

        <div className="flex-1 min-w-32">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Max Price {type === "rent" ? "(/month)" : ""}
          </label>
          <input
            type="number"
            value={filters.maxPrice}
            onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
            placeholder={type === "sale" ? "5,000,000" : "15,000"}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
          />
        </div>

        {/* Bedrooms */}
        <div className="flex-1 min-w-32">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Bedrooms
          </label>
          <select
            value={filters.bedrooms}
            onChange={(e) => handleFilterChange("bedrooms", e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </div>

        {/* Clear Filters Button */}
        <div>
          <button
            onClick={clearFilters}
            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
