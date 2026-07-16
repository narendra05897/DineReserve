import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Heart,
  MapPin,
  Phone,
  Star,
  UtensilsCrossed,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import { addFavorite, getFavorites, removeFavorite } from "../api/favorite.api";
import { getMenusByRestaurant } from "../api/menu.api";
import { createReservation } from "../api/reservation.api";
import { getRestaurantById } from "../api/restaurant.api";
import { createReview, getRestaurantReviews } from "../api/review.api";
import Avatar from "../components/common/Avatar";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import { Field, Textarea } from "../components/common/FormFields";
import Modal from "../components/common/Modal";
import PageLoader from "../components/common/PageLoader";
import StarRating from "../components/common/StarRating";
import BookingForm from "../components/reservation/BookingForm";
import { useAuth } from "../hooks/useAuth";
import { formatRelativeTime } from "../utils/format";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=70";

const TABS = ["Menu", "Reviews", "Details"];

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [restaurant, setRestaurant] = useState(null);
  const [menus, setMenus] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState("Menu");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [booking, setBooking] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([
      getRestaurantById(id),
      getMenusByRestaurant(id).catch(() => []),
      getRestaurantReviews(id).catch(() => []),
    ])
      .then(([r, m, rev]) => {
        if (!active) return;
        setRestaurant(r);
        setMenus(m);
        setReviews(rev);
      })
      .catch(() => toast.error("Couldn't load this restaurant."))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!isAuthenticated) return;
    getFavorites()
      .then((favs) => setIsFavorite(favs.some((f) => f.restaurant?._id === id)))
      .catch(() => {});
  }, [isAuthenticated, id]);

  async function toggleFavorite() {
    if (!isAuthenticated) {
      toast.error("Log in to save favorites.");
      return navigate("/login");
    }
    setIsFavorite((v) => !v);
    try {
      isFavorite ? await removeFavorite(id) : await addFavorite(id);
    } catch {
      setIsFavorite((v) => !v);
      toast.error("Something went wrong.");
    }
  }

  async function handleBookingSubmit(form) {
    if (!isAuthenticated) {
      toast.error("Log in to make a reservation.");
      return navigate("/login");
    }
    setBooking(true);
    try {
      await createReservation({ ...form, restaurant: id });
      toast.success("Table reserved! Check your reservations for the QR ticket.");
      setBookingOpen(false);
      navigate("/reservations");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't complete the reservation.");
    } finally {
      setBooking(false);
    }
  }

  async function handleReviewSubmit(e) {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error("Log in to leave a review.");
      return navigate("/login");
    }
    setSubmittingReview(true);
    try {
      const newReview = await createReview({ restaurant: id, ...reviewForm });
      setReviews((prev) => [newReview, ...prev]);
      setReviewForm({ rating: 5, comment: "" });
      toast.success("Review posted. Thank you!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't post your review.");
    } finally {
      setSubmittingReview(false);
    }
  }

  if (loading) return <PageLoader />;
  if (!restaurant) return null;

  const image = restaurant.images?.[0]?.url || FALLBACK_IMG;
  const menusByCategory = menus.reduce((acc, m) => {
    (acc[m.category] ||= []).push(m);
    return acc;
  }, {});

  return (
    <div className="pb-20">
      {/* Hero image */}
      <div className="relative h-72 w-full overflow-hidden bg-ink-100 sm:h-96">
        <img src={image} alt={restaurant.name} className="h-full w-full object-cover" onError={(e) => (e.currentTarget.src = FALLBACK_IMG)} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-ink-950/10 to-transparent" />
        <div className="container-page absolute inset-x-0 bottom-0 pb-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge className="border-white/30 bg-white/15 text-white backdrop-blur-sm">{restaurant.cuisine}</Badge>
                {restaurant.averageRating > 0 && (
                  <span className="flex items-center gap-1 text-sm font-semibold text-white">
                    <Star size={14} className="fill-gold-400 text-gold-400" />
                    {restaurant.averageRating.toFixed(1)}
                    <span className="font-normal text-white/70">({restaurant.totalReviews} reviews)</span>
                  </span>
                )}
              </div>
              <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">{restaurant.name}</h1>
              <p className="mt-1 flex items-center gap-1 text-sm text-white/80">
                <MapPin size={14} /> {restaurant.location}
              </p>
            </div>
            <button
              onClick={toggleFavorite}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink-700 shadow-sm backdrop-blur-sm hover:scale-105"
            >
              <Heart size={18} className={isFavorite ? "fill-ember-500 text-ember-500" : ""} />
            </button>
          </div>
        </div>
      </div>

      <div className="container-page mt-8 grid gap-8 lg:grid-cols-3">
        {/* Left: tabs content */}
        <div className="lg:col-span-2">
          <div className="mb-6 flex gap-1 border-b border-ink-100">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab ? "text-ink-900" : "text-ink-400 hover:text-ink-700"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="tab-underline" className="absolute inset-x-0 -bottom-px h-0.5 bg-ember-500" />
                )}
              </button>
            ))}
          </div>

          {activeTab === "Menu" && (
            <div className="space-y-8">
              {Object.keys(menusByCategory).length === 0 ? (
                <p className="text-sm text-ink-400">This restaurant hasn't published a menu yet.</p>
              ) : (
                Object.entries(menusByCategory).map(([category, items]) => (
                  <div key={category}>
                    <h3 className="mb-3 font-display text-lg font-semibold text-ink-900">{category}</h3>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item._id} className="flex items-center justify-between gap-4 rounded-xl border border-ink-100 bg-white p-4">
                          <div className="min-w-0">
                            <p className="font-medium text-ink-900">{item.name}</p>
                            <p className="mt-0.5 line-clamp-1 text-xs text-ink-500">{item.description}</p>
                          </div>
                          <span className="shrink-0 font-mono font-semibold text-ink-800">₹{item.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "Reviews" && (
            <div>
              {isAuthenticated && (
                <form onSubmit={handleReviewSubmit} className="card-surface mb-6 space-y-3 p-5">
                  <Field label="Your rating">
                    <StarRating value={reviewForm.rating} interactive size={22} onChange={(v) => setReviewForm((f) => ({ ...f, rating: v }))} />
                  </Field>
                  <Field label="Your review">
                    <Textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                      placeholder="Share how your visit went..."
                      required
                    />
                  </Field>
                  <Button type="submit" variant="primary" size="sm" loading={submittingReview}>
                    Post review
                  </Button>
                </form>
              )}

              {reviews.length === 0 ? (
                <p className="text-sm text-ink-400">No reviews yet — be the first to share your experience.</p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div key={rev._id} className="flex gap-3 border-b border-ink-100 pb-4">
                      <Avatar name={rev.customer?.name || "Guest"} size={36} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-ink-900">{rev.customer?.name || "Guest"}</p>
                          <span className="text-xs text-ink-400">{formatRelativeTime(rev.createdAt)}</span>
                        </div>
                        <StarRating value={rev.rating} size={13} />
                        <p className="mt-1.5 text-sm text-ink-600">{rev.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "Details" && (
            <div className="space-y-4 text-sm text-ink-600">
              <p>{restaurant.description}</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-ink-100 bg-white p-3.5">
                  <Clock size={16} className="text-ember-500" />
                  <span>{restaurant.openingTime} – {restaurant.closingTime}</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-ink-100 bg-white p-3.5">
                  <Phone size={16} className="text-ember-500" />
                  <span>{restaurant.phone}</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-ink-100 bg-white p-3.5">
                  <UtensilsCrossed size={16} className="text-ember-500" />
                  <span>{restaurant.cuisine} cuisine</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-ink-100 bg-white p-3.5">
                  <MapPin size={16} className="text-ember-500" />
                  <span>{restaurant.location}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: booking card */}
        <div>
          <div className="card-surface sticky top-24 p-6">
            <h3 className="font-display text-lg font-semibold text-ink-900">Reserve a table</h3>
            <p className="mt-1 text-sm text-ink-500">Instant confirmation with a QR check-in ticket.</p>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-ink-50 px-3.5 py-2.5 text-xs text-ink-600">
              <Calendar size={14} className="text-ember-500" />
              Open {restaurant.openingTime} – {restaurant.closingTime}
            </div>
            <Button variant="accent" size="lg" className="mt-5 w-full" onClick={() => setBookingOpen(true)}>
              Book a table
            </Button>
          </div>
        </div>
      </div>

      <Modal open={bookingOpen} onClose={() => setBookingOpen(false)} title={`Reserve at ${restaurant.name}`}>
        <BookingForm onSubmit={handleBookingSubmit} submitting={booking} />
      </Modal>
    </div>
  );
}
