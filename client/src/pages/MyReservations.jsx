import { CalendarX } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { cancelReservation, getMyReservations, getReservationQR } from "../api/reservation.api";
import EmptyState from "../components/common/EmptyState";
import Modal from "../components/common/Modal";
import { ReservationCardSkeleton } from "../components/common/Skeleton";
import QRTicket from "../components/reservation/QRTicket";
import ReservationCard from "../components/reservation/ReservationCard";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";

const FILTERS = ["all", "booked", "completed", "cancelled"];

export default function MyReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [cancellingId, setCancellingId] = useState(null);
  const [qrModal, setQrModal] = useState({ open: false, reservation: null, qrCode: null, loading: false });

  function load() {
    setLoading(true);
    getMyReservations()
      .then(setReservations)
      .catch(() => toast.error("Couldn't load your reservations."))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleCancel(id) {
    if (!confirm("Cancel this reservation? This can't be undone.")) return;
    setCancellingId(id);
    try {
      await cancelReservation(id);
      setReservations((prev) => prev.map((r) => (r._id === id ? { ...r, status: "cancelled" } : r)));
      toast.success("Reservation cancelled.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't cancel this reservation.");
    } finally {
      setCancellingId(null);
    }
  }

  async function handleViewQR(reservation) {
    setQrModal({ open: true, reservation, qrCode: null, loading: true });
    try {
      const qrCode = await getReservationQR(reservation._id);
      setQrModal((m) => ({ ...m, qrCode, loading: false }));
    } catch {
      toast.error("Couldn't load QR ticket.");
      setQrModal((m) => ({ ...m, loading: false }));
    }
  }

  const filtered = filter === "all" ? reservations : reservations.filter((r) => r.status === filter);

  return (
    <div className="container-page py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-ink-900">My reservations</h1>
          <p className="mt-1 text-sm text-ink-500">Your table, your ticket, your time.</p>
        </div>
        <div className="flex gap-1.5 rounded-full bg-ink-100 p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
                filter === f ? "bg-white text-ink-900 shadow-sm" : "text-ink-500 hover:text-ink-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => <ReservationCardSkeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={CalendarX}
          title="No reservations here"
          description="When you book a table, it'll show up as a ticket right here."
          action={
            <Button as={Link} to="/restaurants" variant="accent">
              Find a restaurant
            </Button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((r) => (
            <ReservationCard
              key={r._id}
              reservation={r}
              onCancel={handleCancel}
              onViewQR={handleViewQR}
              cancelling={cancellingId === r._id}
            />
          ))}
        </div>
      )}

      <Modal open={qrModal.open} onClose={() => setQrModal({ open: false, reservation: null, qrCode: null, loading: false })}>
        <QRTicket reservation={qrModal.reservation} qrCode={qrModal.qrCode} loading={qrModal.loading} />
      </Modal>
    </div>
  );
}
