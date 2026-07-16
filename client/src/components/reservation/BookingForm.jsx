import { useState } from "react";
import { Calendar, Users } from "lucide-react";
import Button from "../common/Button";
import { Field, Input, Select, Textarea } from "../common/FormFields";
import { TIME_SLOTS } from "../../utils/constants";
import { formatTime } from "../../utils/format";

const today = new Date().toISOString().split("T")[0];

export default function BookingForm({ onSubmit, submitting }) {
  const [form, setForm] = useState({
    reservationDate: today,
    reservationTime: TIME_SLOTS[0],
    guestCount: 2,
    specialRequest: "",
  });
  const [error, setError] = useState("");

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.reservationDate || !form.reservationTime || !form.guestCount) {
      setError("Please fill in date, time, and guest count.");
      return;
    }
    setError("");
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Date" required>
          <Input type="date" min={today} value={form.reservationDate} onChange={(e) => update("reservationDate", e.target.value)} required />
        </Field>
        <Field label="Time" required>
          <Select value={form.reservationTime} onChange={(e) => update("reservationTime", e.target.value)}>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t}>{formatTime(t)}</option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Number of guests" required>
        <div className="relative">
          <Users size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
          <Input
            type="number"
            min={1}
            max={20}
            value={form.guestCount}
            onChange={(e) => update("guestCount", Number(e.target.value))}
            className="pl-10"
            required
          />
        </div>
      </Field>

      <Field label="Special request" hint="Optional — allergies, occasion, seating preference">
        <Textarea
          rows={3}
          value={form.specialRequest}
          onChange={(e) => update("specialRequest", e.target.value)}
          placeholder="E.g. Window seat for an anniversary dinner"
        />
      </Field>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <Button type="submit" variant="accent" size="lg" loading={submitting} icon={Calendar} className="w-full">
        Confirm reservation
      </Button>
    </form>
  );
}
