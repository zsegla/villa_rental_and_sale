import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { VillaCard } from "../components/VillaCard";
import { FilterBar } from "../components/FilterBar";

export function VillasForRent() {
  const [filters, setFilters] = useState({});
  const villas = useQuery(api.villas.list, { type: "rent", ...filters });
  const locations = useQuery(api.villas.getLocations);

  if (villas === undefined || locations === undefined) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Villas for Rent
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience luxury living with our curated collection of rental villas
          </p>
        </div>

        {/* Filters */}
        <FilterBar
          onFilterChange={setFilters}
          locations={locations}
          type="rent"
        />

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            {villas.length} {villas.length === 1 ? "villa" : "villas"} found
          </p>
        </div>

        {/* Villa Grid */}
        {villas.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {villas.map((villa) => (
              <VillaCard key={villa._id} villa={villa} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No villas found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your filters to see more results</p>
            <button
              onClick={() => setFilters({})}
              className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-300"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
