import { CalendarRange, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { checkInReservation, getAllReservations } from "../../api/reservation.api";
import Badge from "../../components/common/Badge";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import { TableRowSkeleton } from "../../components/common/Skeleton";
import { RESERVATION_STATUS_STYLES } from "../../utils/constants";
import { formatDate, formatTime } from "../../utils/format";

const FILTERS = ["all", "booked", "completed", "cancelled"];

export default function AdminReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [checkingInId, setCheckingInId] = useState(null);

  function load() {
    setLoading(true);
    getAllReservations()
      .then(setReservations)
      .catch(() => toast.error("Couldn't load reservations."))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleCheckIn(reservationId) {
    setCheckingInId(reservationId);
    try {
      await checkInReservation(reservationId);
      setReservations((prev) => prev.map((r) => (r._id === reservationId ? { ...r, status: "completed" } : r)));
      toast.success("Guest checked in.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Check-in failed.");
    } finally {
      setCheckingInId(null);
    }
  }

  const filtered = filter === "all" ? reservations : reservations.filter((r) => r.status === filter);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-900">Reservations</h1>
          <p className="mt-1 text-sm text-ink-500">Every booking, across every restaurant.</p>
        </div>
        <div className="flex gap-1.5 rounded-full bg-white p-1 shadow-card">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === f ? "bg-ink-900 text-paper" : "text-ink-500 hover:bg-ink-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-400">
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Restaurant</th>
              <th className="px-4 py-3 font-medium">Date / Time</th>
              <th className="px-4 py-3 font-medium">Guests</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => <TableRowSkeleton key={i} cols={6} />)
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-0">
                  <EmptyState icon={CalendarRange} title="No reservations" description="Nothing matches this filter yet." />
                </td>
              </tr>
            ) : (
              filtered.map((r) => {
                const status = RESERVATION_STATUS_STYLES[r.status] || RESERVATION_STATUS_STYLES.booked;
                return (
                  <tr key={r._id} className="hover:bg-ink-50/50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink-900">{r.customer?.name}</p>
                      <p className="text-xs text-ink-400">{r.customer?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-ink-600">{r.restaurant?.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-ink-600">
                      {formatDate(r.reservationDate, { weekday: undefined, year: undefined })} · {formatTime(r.reservationTime)}
                    </td>
                    <td className="px-4 py-3 text-ink-600">{r.guestCount}</td>
                    <td className="px-4 py-3">
                      <Badge className={status.className}>{status.label}</Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {r.status === "booked" && (
                        <Button
                          size="sm"
                          variant="outline"
                          icon={CheckCircle2}
                          loading={checkingInId === r._id}
                          onClick={() => handleCheckIn(r._id)}
                        >
                          Check in
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
