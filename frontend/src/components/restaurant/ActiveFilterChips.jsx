import { X } from "lucide-react";

const ActiveFilterChips = ({ filters, onChange }) => {
  const chips = [];

  filters.cuisine.forEach((cuisine) => {
    chips.push({
      label: cuisine,
      key: "cuisine",
      value: cuisine,
    });
  });

  if (filters.priceTier) {
    chips.push({
      label: `Price tier ${filters.priceTier}`,
      key: "priceTier",
      value: filters.priceTier,
    });
  }

  if (filters.minRating) {
    chips.push({
      label: `${filters.minRating}+ stars`,
      key: "minRating",
      value: filters.minRating,
    });
  }

  if (filters.dietaryOption) {
    chips.push({
      label: filters.dietaryOption,
      key: "dietaryOption",
      value: filters.dietaryOption,
    });
  }

  if (filters.openNow) {
    chips.push({
      label: "Open now",
      key: "openNow",
      value: true,
    });
  }

  if (filters.sortBy) {
    const sortLabels = {
      rating: "Highest rated",
      deliveryTime: "Fastest delivery",
      priceTier: "Lowest price",
    };

    chips.push({
      label: sortLabels[filters.sortBy],
      key: "sortBy",
      value: filters.sortBy,
    });
  }

  const removeChip = (chip) => {
    if (chip.key === "cuisine") {
      onChange({
        ...filters,
        cuisine: filters.cuisine.filter(
          (cuisine) => cuisine !== chip.value
        ),
      });
    } else {
      onChange({
        ...filters,
        [chip.key]: chip.key === "openNow" ? false : "",
      });
    }
  };

  if (chips.length === 0) return null;

  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-gray-600">
        Active filters:
      </span>

      {chips.map((chip) => (
        <button
          key={`${chip.key}-${chip.value}`}
          type="button"
          onClick={() => removeChip(chip)}
          className="flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-sm font-medium text-orange-700 hover:bg-orange-100"
        >
          {chip.label}
          <X size={14} />
        </button>
      ))}
    </div>
  );
};

export default ActiveFilterChips;