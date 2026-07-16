import { Calendar, Clock, MapPin, UtensilsCrossed, Users } from "lucide-react";
import Spinner from "../common/Spinner";
import { formatDate, formatTime } from "../../utils/format";

export default function QRTicket({ reservation, qrCode, loading }) {
  if (!reservation) return null;

  return (
    <div className="ticket-notch mx-auto max-w-xs overflow-hidden rounded-2xl border border-ink-100 shadow-ticket">
      <div className="bg-ink-900 px-5 py-4 text-center text-paper">
        <UtensilsCrossed size={18} className="mx-auto mb-1 text-ember-400" />
        <p className="font-display text-sm font-semibold tracking-wide">DineReserve Pass</p>
      </div>

      <div className="flex flex-col items-center gap-1 bg-white px-5 py-5">
        <p className="font-display text-lg font-semibold text-ink-900">{reservation.restaurant?.name}</p>
        <p className="flex items-center gap-1 text-xs text-ink-500">
          <MapPin size={12} /> {reservation.restaurant?.location}
        </p>

        <div className="my-4 flex h-52 w-52 items-center justify-center rounded-xl border border-ink-100 bg-ink-50 p-2">
          {loading ? (
            <Spinner />
          ) : qrCode ? (
            <img src={qrCode} alt="Reservation QR code" className="h-full w-full object-contain" />
          ) : (
            <p className="text-center text-xs text-ink-400">QR unavailable</p>
          )}
        </div>

        <div className="grid w-full grid-cols-3 gap-2 border-t border-dashed border-ink-100 pt-3 text-center text-xs">
          <div>
            <Calendar size={13} className="mx-auto mb-1 text-ink-400" />
            <p className="font-mono font-medium text-ink-800">{formatDate(reservation.reservationDate, { weekday: undefined, year: undefined })}</p>
          </div>
          <div>
            <Clock size={13} className="mx-auto mb-1 text-ink-400" />
            <p className="font-mono font-medium text-ink-800">{formatTime(reservation.reservationTime)}</p>
          </div>
          <div>
            <Users size={13} className="mx-auto mb-1 text-ink-400" />
            <p className="font-mono font-medium text-ink-800">{reservation.guestCount}</p>
          </div>
        </div>
        <p className="mt-3 font-mono text-[10px] text-ink-300">#{reservation._id}</p>
      </div>
    </div>
  );
}
