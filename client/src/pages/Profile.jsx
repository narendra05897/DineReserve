import { Mail, Phone, ShieldCheck, User as UserIcon } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import Avatar from "../components/common/Avatar";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import { Field, Input } from "../components/common/FormFields";
import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user, updateMyProfile } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateMyProfile(form);
      toast.success("Profile updated.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't update profile.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="container-page max-w-3xl py-10">
      <h1 className="font-display text-3xl font-semibold text-ink-900">Profile</h1>
      <p className="mt-1 text-sm text-ink-500">Manage your personal details.</p>

      <div className="mt-8 card-surface p-6 sm:p-8">
        <div className="mb-8 flex items-center gap-4">
          <Avatar name={user?.name} url={user?.avatar?.url} size={64} />
          <div>
            <p className="font-display text-xl font-semibold text-ink-900">{user?.name}</p>
            <Badge className="mt-1 border-ember-200 bg-ember-50 text-ember-700">
              <ShieldCheck size={11} /> {user?.role}
            </Badge>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Full name" required>
            <div className="relative">
              <UserIcon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
              <Input className="pl-10" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
          </Field>

          <Field label="Email address" hint="Contact support to change your email">
            <div className="relative">
              <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
              <Input className="pl-10 bg-ink-50" value={user?.email || ""} disabled />
            </div>
          </Field>

          <Field label="Phone number" required>
            <div className="relative">
              <Phone size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400" />
              <Input className="pl-10" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
            </div>
          </Field>

          <Button type="submit" variant="accent" loading={saving}>
            Save changes
          </Button>
        </form>
      </div>
    </div>
  );
}
