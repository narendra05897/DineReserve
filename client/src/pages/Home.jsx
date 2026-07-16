import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  MapPin,
  QrCode,
  Search,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getRestaurants } from "../api/restaurant.api";
import RestaurantCard from "../components/restaurant/RestaurantCard";
import { RestaurantCardSkeleton } from "../components/common/Skeleton";
import Button from "../components/common/Button";
import { useAuth } from "../hooks/useAuth";

const HOW_IT_WORKS = [
  {
    icon: Search,
    title: "Discover",
    desc: "Browse restaurants by cuisine, location, or your favourite dishes.",
  },
  {
    icon: CalendarCheck,
    title: "Reserve",
    desc: "Pick your date and time and confirm your table instantly.",
  },
  {
    icon: QrCode,
    title: "Check In",
    desc: "Show your reservation QR and enjoy a seamless dining experience.",
  },
];

const CATEGORIES = [
  "Italian",
  "Chinese",
  "Biryani",
  "Cafe",
  "Pizza",
  "South Indian",
];

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    getRestaurants({ limit: 6 })
      .then((res) => setRestaurants(res.items))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    navigate(
      search
        ? `/restaurants?search=${encodeURIComponent(search)}`
        : "/restaurants"
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b bg-white">
  <div className="container-page py-16 text-center">
    <h1 className="text-4xl font-bold text-ink-900">
      Welcome to DineReserve
    </h1>

    <p className="mt-3 text-ink-500">
      Reserve tables online and manage restaurant bookings easily.
    </p>

    <form
      onSubmit={handleSearch}
      className="mx-auto mt-8 flex max-w-xl gap-2"
    >
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search restaurants..."
        className="input-field flex-1"
      />

      <Button type="submit" variant="accent">
        Search
      </Button>
    </form>

    <div className="mt-8">
      <Button
        as={Link}
        to="/restaurants"
        variant="accent"
      >
        Explore Restaurants
      </Button>
    </div>
  </div>
</section>

      {/* How It Works */}
      <section className="container-page py-12 sm:py-16">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
            How it works
          </h2>

          <p className="mt-2 text-sm text-ink-500">
            Reserve your table in three simple steps.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-surface p-5 transition hover:-translate-y-1"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-ember-50 text-ember-600">
                <step.icon size={20} />
              </div>

              <h3 className="font-display text-lg font-semibold text-ink-900">
                {step.title}
              </h3>

              <p className="mt-1.5 text-sm text-ink-500">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="container-page pb-16">
        <div className="grid grid-cols-2 gap-6 rounded-3xl bg-white p-8 shadow-card sm:grid-cols-4">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-ember-600">
              100+
            </h3>
            <p className="text-sm text-ink-500">
              Restaurants
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-ember-600">
              5K+
            </h3>
            <p className="text-sm text-ink-500">
              Reservations
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-ember-600">
              3K+
            </h3>
            <p className="text-sm text-ink-500">
              Customers
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold text-ember-600">
              20+
            </h3>
            <p className="text-sm text-ink-500">
              Cities
            </p>
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="container-page pb-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
              Popular Restaurants
            </h2>

            <p className="mt-1 text-sm text-ink-500">
              Handpicked places loved by our users.
            </p>
          </div>

          <Link
            to="/restaurants"
            className="hidden items-center gap-1 text-sm font-medium text-ember-600 hover:underline sm:flex"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <RestaurantCardSkeleton key={i} />
              ))
            : restaurants.map((r) => (
                <RestaurantCard
                  key={r._id}
                  restaurant={r}
                />
              ))}
        </div>

        {!loading && restaurants.length === 0 && (
          <div className="rounded-2xl border border-dashed border-ink-200 py-16 text-center text-ink-500">
            <MapPin className="mx-auto mb-3 text-ink-300" />
            No restaurants listed yet — check back soon.
          </div>
        )}
      </section>
    </div>
  );
}