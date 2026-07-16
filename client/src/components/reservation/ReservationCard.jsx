import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, QrCode, Users, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Badge from "../common/Badge";
import Button from "../common/Button";
import { RESERVATION_STATUS_STYLES } from "../../utils/constants";
import { formatDate, formatTime } from "../../utils/format";

export default function ReservationCard({ reservation, onCancel, onViewQR, cancelling }) {
  const status = RESERVATION_STATUS_STYLES[reservation.status] || RESERVATION_STATUS_STYLES.booked;
  const canAct = reservation.status === "booked";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="ticket-notch flex flex-col overflow-hidden rounded-2xl shadow-ticket sm:flex-row"
    >
      {/* Stub body */}
      <div className="flex-1 bg-white p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-lg font-semibold text-ink-900">
              {reservation.restaurant?.name || "Restaurant"}
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-500">
              <MapPin size={12} /> {reservation.restaurant?.location}
            </p>
          </div>
          <Badge className={status.className}>{status.label}</Badge>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-dashed border-ink-100 pt-3 text-sm">
          <div>
            <p className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-ink-400">
              <Calendar size={11} /> Date
            </p>
            <p className="mt-0.5 font-mono font-medium text-ink-800">{formatDate(reservation.reservationDate, { weekday: undefined, year: undefined })}</p>
          </div>
          <div>
            <p className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-ink-400">
              <Clock size={11} /> Time
            </p>
            <p className="mt-0.5 font-mono font-medium text-ink-800">{formatTime(reservation.reservationTime)}</p>
          </div>
          <div>
            <p className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-ink-400">
              <Users size={11} /> Guests
            </p>
            <p className="mt-0.5 font-mono font-medium text-ink-800">{reservation.guestCount}</p>
          </div>
        </div>

        {reservation.tables?.length > 0 && (
          <p className="mt-3 text-xs text-ink-500">
            Table{reservation.tables.length > 1 ? "s" : ""}:{" "}
            <span className="font-medium text-ink-700">
              {reservation.tables.map((t) => t.tableNumber).join(", ")}
            </span>
          </p>
        )}

        {reservation.specialRequest && (
          <p className="mt-2 rounded-lg bg-ink-50 px-3 py-2 text-xs italic text-ink-500">
            "{reservation.specialRequest}"
          </p>
        )}
      </div>

      {/* Perforation + stub */}
      <div className="ticket-perforation relative flex shrink-0 flex-row items-center justify-around gap-2 bg-parchment p-4 sm:w-36 sm:flex-col sm:border-l-0 sm:pl-6">
        <Button
          variant="outline"
          size="sm"
          icon={QrCode}
          onClick={() => onViewQR(reservation)}
          className="w-full !bg-white"
        >
          QR Pass
        </Button>
        {canAct ? (
          <Button
            variant="danger"
            size="sm"
            icon={XCircle}
            loading={cancelling}
            onClick={() => onCancel(reservation._id)}
            className="w-full"
          >
            Cancel
          </Button>
        ) : (
          <Link to={`/restaurants/${reservation.restaurant?._id}`} className="w-full">
            <Button variant="ghost" size="sm" className="w-full">
              Book again
            </Button>
          </Link>
        )}
      </div>
    </motion.div>
  );
}
