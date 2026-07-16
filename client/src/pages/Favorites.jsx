import { HeartOff } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getFavorites, removeFavorite } from "../api/favorite.api";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { RestaurantCardSkeleton } from "../components/common/Skeleton";
import RestaurantCard from "../components/restaurant/RestaurantCard";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFavorites()
      .then(setFavorites)
      .catch(() => toast.error("Couldn't load favorites."))
      .finally(() => setLoading(false));
  }, []);

  async function handleRemove(restaurantId) {
    setFavorites((prev) => prev.filter((f) => f.restaurant?._id !== restaurantId));
    try {
      await removeFavorite(restaurantId);
      toast.success("Removed from favorites");
    } catch {
      toast.error("Couldn't remove favorite.");
    }
  }

  return (
    <div className="container-page py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-ink-900">Your favorites</h1>
        <p className="mt-1 text-sm text-ink-500">The tables you keep coming back to.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => <RestaurantCardSkeleton key={i} />)}
        </div>
      ) : favorites.length === 0 ? (
        <EmptyState
          icon={HeartOff}
          title="No favorites yet"
          description="Tap the heart on any restaurant to save it here for later."
          action={
            <Button as={Link} to="/restaurants" variant="accent">
              Browse restaurants
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map(
            (f) =>
              f.restaurant && (
                <RestaurantCard
                  key={f._id}
                  restaurant={f.restaurant}
                  isFavorite
                  onToggleFavorite={() => handleRemove(f.restaurant._id)}
                />
              )
          )}
        </div>
      )}
    </div>
  );
}
