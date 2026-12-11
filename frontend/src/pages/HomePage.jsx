import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { RefreshCw } from "lucide-react";
import { getRestaurants } from "../services/restaurantService";
import RestaurantCard from "../components/restaurant/RestaurantCard";
import SearchBar from "../components/common/SearchBar";
import RestaurantFilters from "../components/restaurant/RestaurantFilters";
import ActiveFilterChips from "../components/restaurant/ActiveFilterChips";
import useDebounce from "../hooks/useDebounce";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const initialFilters = {
  cuisine: [],
  priceTier: "",
  minRating: "",
  dietaryOption: "",
  openNow: false,
  sortBy: "",
};

const HomePage = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const fetchPage = async (pageNumber, reset = false) => {
    try {
      if (reset) {
        setLoading(true);
        setError("");
      } else {
        setLoadingMore(true);
      }

      const result = await getRestaurants({
        page: pageNumber,
        limit: 10,
        search: debouncedSearch,
        cuisine: filters.cuisine,
        priceTier: filters.priceTier,
        minRating: filters.minRating,
        dietaryOption: filters.dietaryOption,
        openNow: filters.openNow ? "true" : "",
        sortBy: filters.sortBy,
      });

      setRestaurants((previous) =>
        reset ? result.data : [...previous, ...result.data],
      );

      setPage(pageNumber);
      setHasMore(pageNumber < result.totalPages);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchPage(1, true);
  }, [debouncedSearch, filters]);

  const loadMore = () => {
    if (!loading && !loadingMore && hasMore && !error) {
      fetchPage(page + 1);
    }
  };

  const clearFilters = () => {
    setFilters(initialFilters);
  };

  const handleRefresh = async () => {
    if (loading || loadingMore || refreshing) return;

    setRefreshing(true);

    try {
      await fetchPage(1, true);
    } finally {
      setRefreshing(false);
    }
  };

  useLayoutEffect(() => {
    if (!loading && !refreshing && restaurants.length > 0) {
      scrollParentRef.current?.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
  }, [refreshing, loading, restaurants]);

  const scrollParentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: restaurants.length,
    getScrollElement: () => scrollParentRef.current,
    estimateSize: () => 350,
    overscan: 3,
  });

  useEffect(() => {
    const lastItem = virtualizer.getVirtualItems().at(-1);

    if (lastItem && lastItem.index >= restaurants.length - 3) {
      loadMore();
    }
  }, [virtualizer.getVirtualItems(), restaurants.length]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Discover Restaurants
            </h1>
            <p className="mt-2 text-gray-500">
              Discover great food around you.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-sm font-medium text-gray-700">
                  Hi, {user?.name}
                </span>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </header>

        <div className="mb-6 max-w-2xl">
          <SearchBar value={search} onChange={setSearch} />
        </div>

        <div className="mb-8">
          <RestaurantFilters
            filters={filters}
            onChange={setFilters}
            onClear={clearFilters}
          />
        </div>

        <ActiveFilterChips filters={filters} onChange={setFilters} />

        {loading ? (
          <p className="py-10 text-center text-gray-500">
            Loading restaurants...
          </p>
        ) : error && restaurants.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-red-600">{error}</p>
            <button onClick={() => fetchPage(1, true)}>Retry</button>
          </div>
        ) : restaurants.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No restaurants found. Try changing your filters.
          </p>
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing {restaurants.length} restaurants
              </p>

              <button
                type="button"
                onClick={handleRefresh}
                disabled={loading || loadingMore || refreshing}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh
              </button>
            </div>

            <div ref={scrollParentRef} className="h-[75vh] overflow-auto">
              <div
                style={{
                  height: `${virtualizer.getTotalSize()}px`,
                  position: "relative",
                }}
              >
                {virtualizer.getVirtualItems().map((virtualRow) => {
                  const restaurant = restaurants[virtualRow.index];

                  return (
                    <div
                      key={restaurant._id}
                      data-index={virtualRow.index}
                      ref={virtualizer.measureElement}
                      className="absolute left-0 top-0 w-full pb-6"
                      style={{
                        transform: `translateY(${virtualRow.start}px)`,
                      }}
                    >
                      <RestaurantCard restaurant={restaurant} />
                    </div>
                  );
                })}
              </div>
            </div>

            {loadingMore && (
              <p className="py-5 text-center text-gray-500">
                Loading more restaurants...
              </p>
            )}

            {!hasMore && (
              <p className="py-5 text-center text-gray-400">
                You've reached the end.
              </p>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default HomePage;
