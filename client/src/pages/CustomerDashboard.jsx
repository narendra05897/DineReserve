import { CalendarCheck, CalendarClock, CalendarX, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { getCustomerDashboard } from "../api/dashboard.api";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import { StatCardSkeleton } from "../components/common/Skeleton";
import StatCard from "../components/dashboard/StatCard";
import { RESERVATION_STATUS_STYLES } from "../utils/constants";
import { formatDate, formatTime } from "../utils/format";
import Badge from "../components/common/Badge";
import { useAuth } from "../hooks/useAuth";

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomerDashboard()
      .then(setData)
      .catch(() => toast.error("Couldn't load your dashboard."))
      .finally(() => setLoading(false));
  }, []);

  const stats = data?.stats || {};

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-3xl font-semibold text-ink-900">
        Welcome back, {user?.name?.split(" ")[0]}
      </h1>
      <p className="mt-1 text-sm text-ink-500">Here's what's on your table.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard label="Upcoming" value={stats.upcomingReservations ?? 0} icon={CalendarClock} accent="ember" />
            <StatCard label="Completed" value={stats.completedReservations ?? 0} icon={CheckCircle2} accent="emerald" />
            <StatCard label="Total booked" value={stats.totalReservations ?? 0} icon={CalendarCheck} accent="ink" />
            <StatCard label="Cancelled" value={stats.cancelledReservations ?? 0} icon={CalendarX} accent="gold" />
          </>
        )}
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink-900">Recent reservations</h2>
          <Link to="/reservations" className="text-sm font-medium text-ember-600 hover:underline">
            View all
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-20 animate-pulse rounded-2xl bg-ink-100" />
            ))}
          </div>
        ) : !data?.recentReservations?.length ? (
          <EmptyState
            icon={CalendarCheck}
            title="No reservations yet"
            description="Book your first table and it'll show up here."
            action={<Button as={Link} to="/restaurants" variant="accent">Find a restaurant</Button>}
          />
        ) : (
          <div className="card-surface divide-y divide-ink-100">
            {data.recentReservations.map((r) => {
              const status = RESERVATION_STATUS_STYLES[r.status] || RESERVATION_STATUS_STYLES.booked;
              return (
                <div key={r._id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                  <div>
                    <p className="font-medium text-ink-900">{r.restaurant?.name}</p>
                    <p className="text-xs text-ink-500">{r.restaurant?.location}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-sm text-ink-600">
                      {formatDate(r.reservationDate, { weekday: undefined, year: undefined })} · {formatTime(r.reservationTime)}
                    </span>
                    <Badge className={status.className}>{status.label}</Badge>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
