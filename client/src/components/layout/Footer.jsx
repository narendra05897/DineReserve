import { UtensilsCrossed } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white">
      <div className="container-page py-10">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo */}
          <div>
            <Link to="/" className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ember-500 text-white">
                <UtensilsCrossed size={18} />
              </span>

              <span className="text-2xl font-bold text-ink-900">
                DineReserve
              </span>
            </Link>

            <p className="max-w-xs text-sm text-ink-500">
              Reserve tables online and manage restaurant bookings easily.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-ink-900">
              Explore
            </h4>

            <ul className="space-y-3 text-sm text-ink-600">
              <li>
                <Link
                  to="/restaurants"
                  className="hover:text-ember-500"
                >
                  Restaurants
                </Link>
              </li>

              <li>
                <Link
                  to="/favorites"
                  className="hover:text-ember-500"
                >
                  Favorites
                </Link>
              </li>

              <li>
                <Link
                  to="/reservations"
                  className="hover:text-ember-500"
                >
                  My Reservations
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-ink-900">
              Account
            </h4>

            <ul className="space-y-3 text-sm text-ink-600">
              <li>
                <Link
                  to="/login"
                  className="hover:text-ember-500"
                >
                  Log In
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="hover:text-ember-500"
                >
                  Create Account
                </Link>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="hover:text-ember-500"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-5 text-center text-sm text-ink-500">
          © {new Date().getFullYear()} DineReserve | Restaurant Reservation System
        </div>
      </div>
    </footer>
  );
}