import { motion } from "framer-motion";
import { Heart, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=60";

export default function RestaurantCard({
  restaurant,
  isFavorite,
  onToggleFavorite,
}) {
  const image =
    restaurant.images?.[0]?.url ||
    FALLBACK_IMG;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card-surface overflow-hidden"
    >
      <Link to={`/restaurants/${restaurant._id}`}>
        <div className="relative h-44 overflow-hidden">
          <img
            src={image}
            alt={restaurant.name}
            loading="lazy"
            className="h-full w-full object-cover"
            onError={(e) =>
              (e.currentTarget.src = FALLBACK_IMG)
            }
          />

          {onToggleFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleFavorite(
                  restaurant._id
                );
              }}
              className="absolute right-3 top-3 rounded-full bg-white p-2 shadow"
            >
              <Heart
                size={16}
                className={
                  isFavorite
                    ? "fill-red-500 text-red-500"
                    : "text-gray-500"
                }
              />
            </button>
          )}
        </div>

        <div className="p-4">
          <h3 className="text-lg font-semibold text-ink-900">
            {restaurant.name}
          </h3>

          <p className="mt-2 flex items-center gap-2 text-sm text-ink-500">
            <MapPin size={14} />
            {restaurant.location}
          </p>

          {restaurant.averageRating > 0 && (
            <p className="mt-2 flex items-center gap-2 text-sm text-ink-500">
              <Star
                size={14}
                className="fill-yellow-400 text-yellow-400"
              />
              {restaurant.averageRating.toFixed(1)}
              ({restaurant.totalReviews} reviews)
            </p>
          )}

          <p className="mt-2 text-sm text-ink-500">
            {restaurant.cuisine}
          </p>

          <div className="mt-4 border-t pt-3 text-right">
            <span className="text-sm font-medium text-ember-600">
              View Details →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}