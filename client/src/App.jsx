import { AnimatePresence, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import AdminLayout from "./components/layout/AdminLayout";
import AdminRoute from "./components/layout/AdminRoute";
import AppLayout from "./components/layout/AppLayout";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import CustomerDashboard from "./pages/CustomerDashboard";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import Login from "./pages/Login";
import MyReservations from "./pages/MyReservations";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import RestaurantDetail from "./pages/RestaurantDetail";
import Restaurants from "./pages/Restaurants";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminReservations from "./pages/admin/AdminReservations";
import AdminRestaurantManage from "./pages/admin/AdminRestaurantManage";
import AdminRestaurants from "./pages/admin/AdminRestaurants";
import ScanQR from "./pages/admin/ScanQR";

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<PageTransition><Home /></PageTransition>} />
          <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
          <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
          <Route path="/restaurants" element={<PageTransition><Restaurants /></PageTransition>} />
          <Route path="/restaurants/:id" element={<PageTransition><RestaurantDetail /></PageTransition>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<PageTransition><CustomerDashboard /></PageTransition>} />
            <Route path="/reservations" element={<PageTransition><MyReservations /></PageTransition>} />
            <Route path="/favorites" element={<PageTransition><Favorites /></PageTransition>} />
            <Route path="/profile" element={<PageTransition><Profile /></PageTransition>} />
          </Route>

          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<PageTransition><AdminDashboard /></PageTransition>} />
            <Route path="/admin/restaurants" element={<PageTransition><AdminRestaurants /></PageTransition>} />
          <Route
  path="/admin/scan"
  element={
    <PageTransition>
      <ScanQR />
    </PageTransition>
  }
/>
            <Route path="/admin/restaurants/:id" element={<PageTransition><AdminRestaurantManage /></PageTransition>} />
            <Route path="/admin/reservations" element={<PageTransition><AdminReservations /></PageTransition>} />
          </Route>
        </Route>
      </Routes>
    </AnimatePresence>
  );
}
