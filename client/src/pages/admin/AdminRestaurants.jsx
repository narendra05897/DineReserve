import { ImagePlus, Plus, Settings, Store, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import {
  createRestaurant,
  deleteRestaurant,
  getRestaurants,
  updateRestaurant,
  uploadRestaurantImage,
} from "../../api/restaurant.api";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import { TableRowSkeleton } from "../../components/common/Skeleton";
import RestaurantFormModal from "../../components/restaurant/RestaurantFormModal";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=200&q=60";

export default function AdminRestaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingId, setUploadingId] = useState(null);
  const fileInputRef = useRef(null);
  const uploadTargetId = useRef(null);

  function load() {
    setLoading(true);
    getRestaurants({ limit: 50 })
      .then((res) => setRestaurants(res.items))
      .catch(() => toast.error("Couldn't load restaurants."))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleSubmit(form) {
    setSubmitting(true);
    try {
      if (editing) {
        const updated = await updateRestaurant(editing._id, form);
        setRestaurants((prev) => prev.map((r) => (r._id === editing._id ? updated : r)));
        toast.success("Restaurant updated.");
      } else {
        const created = await createRestaurant(form);
        setRestaurants((prev) => [created, ...prev]);
        toast.success("Restaurant created.");
      }
      setModalOpen(false);
      setEditing(null);
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Delete this restaurant? This cannot be undone.")) return;
    try {
      await deleteRestaurant(id);
      setRestaurants((prev) => prev.filter((r) => r._id !== id));
      toast.success("Restaurant deleted.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't delete restaurant.");
    }
  }

  function triggerUpload(id) {
    uploadTargetId.current = id;
    fileInputRef.current?.click();
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    const id = uploadTargetId.current;
    if (!file || !id) return;
    setUploadingId(id);
    try {
      const updated = await uploadRestaurantImage(id, file);
      setRestaurants((prev) => prev.map((r) => (r._id === id ? updated : r)));
      toast.success("Image uploaded.");
    } catch {
      toast.error("Upload failed.");
    } finally {
      setUploadingId(null);
      e.target.value = "";
    }
  }

  return (
    <div>
      <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleFileChange} />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-900">Restaurants</h1>
          <p className="mt-1 text-sm text-ink-500">Manage listings, images, tables, and menus.</p>
        </div>
        <Button
          variant="accent"
          icon={Plus}
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          Add restaurant
        </Button>
      </div>

      <div className="card-surface overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-ink-100 text-xs uppercase tracking-wide text-ink-400">
              <th className="px-4 py-3 font-medium">Restaurant</th>
              <th className="px-4 py-3 font-medium">Cuisine</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Rating</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-50">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={5} />)
            ) : restaurants.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-0">
                  <EmptyState icon={Store} title="No restaurants yet" description="Add your first listing to get started." />
                </td>
              </tr>
            ) : (
              restaurants.map((r) => (
                <tr key={r._id} className="hover:bg-ink-50/50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={r.images?.[0]?.url || FALLBACK_IMG}
                        alt=""
                        className="h-10 w-10 rounded-lg object-cover"
                        onError={(e) => (e.currentTarget.src = FALLBACK_IMG)}
                      />
                      <span className="font-medium text-ink-900">{r.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-600">{r.cuisine}</td>
                  <td className="px-4 py-3 text-ink-600">{r.location}</td>
                  <td className="px-4 py-3 text-ink-600">
                    {r.averageRating > 0 ? `${r.averageRating.toFixed(1)} (${r.totalReviews})` : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => triggerUpload(r._id)}
                        disabled={uploadingId === r._id}
                        className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 hover:text-ink-800 disabled:opacity-50"
                        title="Upload image"
                      >
                        <ImagePlus size={15} />
                      </button>
                      <Link
                        to={`/admin/restaurants/${r._id}`}
                        className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 hover:text-ink-800"
                        title="Manage tables & menu"
                      >
                        <Settings size={15} />
                      </Link>
                      <button
                        onClick={() => {
                          setEditing(r);
                          setModalOpen(true);
                        }}
                        className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-ink-600 hover:bg-ink-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(r._id)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <RestaurantFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialValue={editing}
        submitting={submitting}
      />
    </div>
  );
}
