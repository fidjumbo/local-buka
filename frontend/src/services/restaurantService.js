const API_URL = import.meta.env.VITE_API_URL;

export const getRestaurants = async (params = {}) => {
  const queryParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (
      value !== undefined &&
      value !== null &&
      value !== "" &&
      !(Array.isArray(value) && value.length === 0)
    ) {
      queryParams.set(
        key,
        Array.isArray(value) ? value.join(",") : String(value),
      );
    }
  });

  const response = await fetch(
    `${API_URL}/restaurants?${queryParams.toString()}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch restaurants.");
  }

  return response.json();
};

export const getRestaurantById = async (restaurantId) => {
  const response = await fetch(
    `${API_URL}/restaurants/${restaurantId}`
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to load restaurant details.");
  }

  return result;
};

