import { ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { addFavorite, getFavorites, removeFavorite } from "../api/favorite.api";
import { getRestaurants } from "../api/restaurant.api";
import EmptyState from "../components/common/EmptyState";
import { RestaurantCardSkeleton } from "../components/common/Skeleton";
import RestaurantCard from "../components/restaurant/RestaurantCard";
import RestaurantFilters from "../components/restaurant/RestaurantFilters";
import { useAuth } from "../hooks/useAuth";
import { useDebounce } from "../hooks/useDebounce";

export default function Restaurants() {
  const [searchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();

  const [filters, setFilters] = useState({
    search: searchParams.get("search") || "",
    cuisine: "",
    location: "",
  });
  const debouncedFilters = useDebounce(filters, 400);

  const [restaurants, setRestaurants] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getRestaurants({ ...debouncedFilters, page, limit: 9 })
      .then((res) => {
        if (!active) return;
        setRestaurants(res.items);
        setTotalPages(res.totalPages || 1);
      })
      .catch(() => toast.error("Couldn't load restaurants."))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [debouncedFilters, page]);

  useEffect(() => {
    setPage(1);
  }, [debouncedFilters]);

  useEffect(() => {
    if (!isAuthenticated) {
      setFavoriteIds(new Set());
      return;
    }
    getFavorites()
      .then((data) => setFavoriteIds(new Set(data.map((f) => f.restaurant?._id))))
      .catch(() => {});
  }, [isAuthenticated]);

  async function toggleFavorite(restaurantId) {
    if (!isAuthenticated) {
      toast.error("Log in to save favorites.");
      return;
    }
    const isFav = favoriteIds.has(restaurantId);
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      isFav ? next.delete(restaurantId) : next.add(restaurantId);
      return next;
    });
    try {
      isFav ? await removeFavorite(restaurantId) : await addFavorite(restaurantId);
      toast.success(isFav ? "Removed from favorites" : "Added to favorites");
    } catch {
      toast.error("Something went wrong.");
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        isFav ? next.add(restaurantId) : next.delete(restaurantId);
        return next;
      });
    }
  }

  return (
    <div className="container-page py-10">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-ink-900">Restaurants</h1>
        <p className="mt-1 text-sm text-ink-500">Find your next table.</p>
      </div>

      <div className="mb-8">
        <RestaurantFilters
          filters={filters}
          onChange={setFilters}
          onClear={() => setFilters({ search: "", cuisine: "", location: "" })}
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => <RestaurantCardSkeleton key={i} />)}
        </div>
      ) : restaurants.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No restaurants found"
          description="Try adjusting your search or filters to find more places."
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.map((r) => (
              <RestaurantCard
                key={r._id}
                restaurant={r}
                isFavorite={favoriteIds.has(r._id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-600 hover:bg-ink-100 disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm text-ink-600">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-200 text-ink-600 hover:bg-ink-100 disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
