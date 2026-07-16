import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  UtensilsCrossed,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Avatar from "../common/Avatar";
import Button from "../common/Button";
import NotificationDropdown from "../notification/NotificationDropdown";

const NAV_LINKS = [
  { to: "/restaurants", label: "Restaurants" },
  { to: "/favorites", label: "Favorites" },
  { to: "/reservations", label: "My Reservations" },
];

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    setProfileOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white shadow-sm">
      <nav className="container-page flex h-14 items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white">
            <UtensilsCrossed size={18} />
          </span>

          <span className="text-xl font-bold text-gray-900">
            DineReserve
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-orange-600"
                    : "text-gray-600 hover:text-orange-600"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {isAdmin && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? "text-orange-600"
                    : "text-gray-600 hover:text-orange-600"
                }`
              }
            >
              Admin
            </NavLink>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <NotificationDropdown />

              <div className="relative hidden md:block">
                <button
                  onClick={() => setProfileOpen((o) => !o)}
                  className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-gray-100"
                >
                  <Avatar
                    name={user?.name}
                    url={user?.avatar?.url}
                    size={32}
                  />

                  <span className="text-sm font-medium text-gray-800">
                    {user?.name?.split(" ")[0]}
                  </span>
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() =>
                          setProfileOpen(false)
                        }
                      />

                      <motion.div
                        initial={{
                          opacity: 0,
                          y: -10,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        exit={{
                          opacity: 0,
                          y: -10,
                        }}
                        transition={{
                          duration: 0.15,
                        }}
                        className="absolute right-0 z-20 mt-3 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-xl"
                      >
                        <Link
                          to={
                            isAdmin
                              ? "/admin"
                              : "/dashboard"
                          }
                          onClick={() =>
                            setProfileOpen(false)
                          }
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <LayoutDashboard size={16} />
                          Dashboard
                        </Link>

                        <Link
                          to="/profile"
                          onClick={() =>
                            setProfileOpen(false)
                          }
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <User size={16} />
                          Profile
                        </Link>

                        <Link
                          to="/favorites"
                          onClick={() =>
                            setProfileOpen(false)
                          }
                          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <Heart size={16} />
                          Favorites
                        </Link>

                        <div className="my-2 border-t" />

                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                          <LogOut size={16} />
                          Log out
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Button
                as={Link}
                to="/login"
                variant="ghost"
                size="sm"
              >
                Log in
              </Button>

              <Button
                as={Link}
                to="/register"
                variant="accent"
                size="sm"
              >
                Sign up
              </Button>
            </div>
          )}

          {/* Mobile Menu */}
          <button
            onClick={() =>
              setMobileOpen((o) => !o)
            }
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          >
            {mobileOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            className="overflow-hidden border-t border-gray-200 bg-white md:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-3">
              <Link
                to="/restaurants"
                onClick={() =>
                  setMobileOpen(false)
                }
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                <Search size={16} />
                Restaurants
              </Link>

              {NAV_LINKS.slice(1).map(
                (link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() =>
                      setMobileOpen(false)
                    }
                    className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    {link.label}
                  </Link>
                )
              )}

              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() =>
                    setMobileOpen(false)
                  }
                  className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Admin
                </Link>
              )}

              {isAuthenticated ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() =>
                      setMobileOpen(false)
                    }
                    className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Profile
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-2">
                  <Button
                    as={Link}
                    to="/login"
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    Log in
                  </Button>

                  <Button
                    as={Link}
                    to="/register"
                    variant="accent"
                    size="sm"
                    className="flex-1"
                  >
                    Sign up
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}