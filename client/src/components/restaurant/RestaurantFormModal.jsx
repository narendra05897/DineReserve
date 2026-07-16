import { useEffect, useState } from "react";
import Button from "../common/Button";
import { Field, Input, Select, Textarea } from "../common/FormFields";
import Modal from "../common/Modal";
import { CUISINES } from "../../utils/constants";

const EMPTY = {
  name: "",
  description: "",
  cuisine: CUISINES[0],
  location: "",
  phone: "",
  openingTime: "10:00",
  closingTime: "22:00",
};

export default function RestaurantFormModal({ open, onClose, onSubmit, initialValue, submitting }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    setForm(initialValue ? { ...EMPTY, ...initialValue } : EMPTY);
  }, [initialValue, open]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <Modal open={open} onClose={onClose} title={initialValue ? "Edit restaurant" : "Add restaurant"} maxWidth="max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Restaurant name" required>
          <Input required value={form.name} onChange={(e) => update("name", e.target.value)} />
        </Field>

        <Field label="Description" required>
          <Textarea required value={form.description} onChange={(e) => update("description", e.target.value)} rows={3} />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Cuisine" required>
            <Select value={form.cuisine} onChange={(e) => update("cuisine", e.target.value)}>
              {CUISINES.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </Field>
          <Field label="Location" required>
            <Input required value={form.location} onChange={(e) => update("location", e.target.value)} />
          </Field>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <Field label="Phone" required>
            <Input required value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          </Field>
          <Field label="Opens" required>
            <Input type="time" required value={form.openingTime} onChange={(e) => update("openingTime", e.target.value)} />
          </Field>
          <Field label="Closes" required>
            <Input type="time" required value={form.closingTime} onChange={(e) => update("closingTime", e.target.value)} />
          </Field>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="accent" loading={submitting}>
            {initialValue ? "Save changes" : "Create restaurant"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
