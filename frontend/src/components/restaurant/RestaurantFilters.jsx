import { SlidersHorizontal } from "lucide-react";

const RestaurantFilters = ({ filters, onChange, onClear }) => {
  const updateFilter = (name, value) => {
    onChange({
      ...filters,
      [name]: value,
    });
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold text-gray-900">
          <SlidersHorizontal size={18} />
          Filters
        </h2>

        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-orange-600 hover:text-orange-700"
        >
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Cuisine
          </label>

          <select
            multiple
            value={filters.cuisine}
            onChange={(event) =>
              updateFilter(
                "cuisine",
                Array.from(
                  event.target.selectedOptions,
                  (option) => option.value,
                ),
              )
            }
            className="min-h-28 w-full rounded-lg border border-gray-200 p-2 text-sm"
          >
            {[
              "Nigerian",
              "Seafood",
              "Suya and Grill",
              "Swallow",
              "Jollof",
              "Continental",
              "Desserts",
              "Healthy Food",
              "Pepper Soup",
            ].map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>

          <p className="mt-1 text-xs text-gray-400">
            Hold Ctrl to select multiple cuisines.
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Price tier
          </label>

          <select
            value={filters.priceTier}
            onChange={(event) => updateFilter("priceTier", event.target.value)}
            className="w-full rounded-lg border border-gray-200 p-3 text-sm"
          >
            <option value="">All prices</option>
            <option value="1">₦ - Budget</option>
            <option value="2">₦₦ - Moderate</option>
            <option value="3">₦₦₦ - Expensive</option>
            <option value="4">₦₦₦₦ - Premium</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Minimum rating
          </label>

          <select
            value={filters.minRating}
            onChange={(event) => updateFilter("minRating", event.target.value)}
            className="w-full rounded-lg border border-gray-200 p-3 text-sm"
          >
            <option value="">Any rating</option>
            <option value="3">3.0+ stars</option>
            <option value="3.5">3.5+ stars</option>
            <option value="4">4.0+ stars</option>
            <option value="4.5">4.5+ stars</option>
          </select>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Dietary option
            </label>

            <select
              value={filters.dietaryOption}
              onChange={(event) =>
                updateFilter("dietaryOption", event.target.value)
              }
              className="w-full rounded-lg border border-gray-200 p-3 text-sm"
            >
              <option value="">All options</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Halal">Halal</option>
            </select>
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={filters.openNow}
              onChange={(event) =>
                updateFilter("openNow", event.target.checked)
              }
              className="h-4 w-4 accent-orange-600"
            />
            Open now
          </label>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Sort by
          </label>

          <select
            value={filters.sortBy}
            onChange={(event) => updateFilter("sortBy", event.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Default</option>
            <option value="rating">Highest rated</option>
            <option value="deliveryTime">Fastest delivery</option>
            <option value="priceTier">Lowest price</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default RestaurantFilters;
