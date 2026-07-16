import { ArrowLeft, Plus, Table2, Trash2, UtensilsCrossed } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";
import { createMenu, deleteMenu, getMenusByRestaurant } from "../../api/menu.api";
import { getRestaurantById } from "../../api/restaurant.api";
import { createTable, deleteTable, getTablesByRestaurant } from "../../api/table.api";
import Button from "../../components/common/Button";
import { Field, Input, Select, Textarea } from "../../components/common/FormFields";
import Modal from "../../components/common/Modal";
import PageLoader from "../../components/common/PageLoader";
import { CUISINES } from "../../utils/constants";

const TABLE_EMPTY = { tableNumber: "", capacity: 2 };
const MENU_EMPTY = { name: "", description: "", price: "", category: "" };

export default function AdminRestaurantManage() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [tables, setTables] = useState([]);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  const [tableModal, setTableModal] = useState(false);
  const [tableForm, setTableForm] = useState(TABLE_EMPTY);
  const [savingTable, setSavingTable] = useState(false);

  const [menuModal, setMenuModal] = useState(false);
  const [menuForm, setMenuForm] = useState(MENU_EMPTY);
  const [savingMenu, setSavingMenu] = useState(false);

  useEffect(() => {
    Promise.all([getRestaurantById(id), getTablesByRestaurant(id), getMenusByRestaurant(id)])
      .then(([r, t, m]) => {
        setRestaurant(r);
        setTables(t);
        setMenus(m);
      })
      .catch(() => toast.error("Couldn't load restaurant data."))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleAddTable(e) {
    e.preventDefault();
    setSavingTable(true);
    try {
      const created = await createTable({ ...tableForm, restaurant: id, capacity: Number(tableForm.capacity) });
      setTables((prev) => [...prev, created]);
      setTableModal(false);
      setTableForm(TABLE_EMPTY);
      toast.success("Table added.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't add table.");
    } finally {
      setSavingTable(false);
    }
  }

  async function handleDeleteTable(tableId) {
    if (!confirm("Remove this table?")) return;
    try {
      await deleteTable(tableId);
      setTables((prev) => prev.filter((t) => t._id !== tableId));
      toast.success("Table removed.");
    } catch {
      toast.error("Couldn't remove table.");
    }
  }

  async function handleAddMenu(e) {
    e.preventDefault();
    setSavingMenu(true);
    try {
      const created = await createMenu({ ...menuForm, restaurant: id, price: Number(menuForm.price) });
      setMenus((prev) => [created, ...prev]);
      setMenuModal(false);
      setMenuForm(MENU_EMPTY);
      toast.success("Menu item added.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't add menu item.");
    } finally {
      setSavingMenu(false);
    }
  }

  async function handleDeleteMenu(menuId) {
    if (!confirm("Remove this menu item?")) return;
    try {
      await deleteMenu(menuId);
      setMenus((prev) => prev.filter((m) => m._id !== menuId));
      toast.success("Menu item removed.");
    } catch {
      toast.error("Couldn't remove menu item.");
    }
  }

  if (loading) return <PageLoader />;
  if (!restaurant) return null;

  return (
    <div>
      <Link to="/admin/restaurants" className="mb-4 inline-flex items-center gap-1.5 text-sm text-ink-500 hover:text-ink-800">
        <ArrowLeft size={14} /> Back to restaurants
      </Link>
      <h1 className="font-display text-2xl font-semibold text-ink-900">{restaurant.name}</h1>
      <p className="mt-1 text-sm text-ink-500">{restaurant.location} · {restaurant.cuisine}</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Tables */}
        <div className="card-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink-900">
              <Table2 size={17} className="text-ember-500" /> Tables
            </h2>
            <Button size="sm" variant="outline" icon={Plus} onClick={() => setTableModal(true)}>
              Add table
            </Button>
          </div>
          {tables.length === 0 ? (
            <p className="py-6 text-center text-sm text-ink-400">No tables configured yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {tables.map((t) => (
                <div key={t._id} className="group relative rounded-xl border border-ink-100 p-3 text-center">
                  <p className="font-mono font-semibold text-ink-900">{t.tableNumber}</p>
                  <p className="text-xs text-ink-500">{t.capacity} seats</p>
                  <button
                    onClick={() => handleDeleteTable(t._id)}
                    className="absolute right-1 top-1 rounded-full p-1 text-ink-300 opacity-0 hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Menu */}
        <div className="card-surface p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-ink-900">
              <UtensilsCrossed size={17} className="text-ember-500" /> Menu items
            </h2>
            <Button size="sm" variant="outline" icon={Plus} onClick={() => setMenuModal(true)}>
              Add item
            </Button>
          </div>
          {menus.length === 0 ? (
            <p className="py-6 text-center text-sm text-ink-400">No menu items yet.</p>
          ) : (
            <div className="max-h-96 space-y-2 overflow-y-auto">
              {menus.map((m) => (
                <div key={m._id} className="flex items-center justify-between gap-3 rounded-xl border border-ink-100 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink-900">{m.name}</p>
                    <p className="text-xs text-ink-400">{m.category} · ₹{m.price}</p>
                  </div>
                  <button onClick={() => handleDeleteMenu(m._id)} className="rounded-full p-1.5 text-ink-300 hover:bg-red-50 hover:text-red-500">
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal open={tableModal} onClose={() => setTableModal(false)} title="Add table">
        <form onSubmit={handleAddTable} className="space-y-4">
          <Field label="Table number" required>
            <Input required value={tableForm.tableNumber} onChange={(e) => setTableForm((f) => ({ ...f, tableNumber: e.target.value }))} placeholder="T-01" />
          </Field>
          <Field label="Capacity" required>
            <Input type="number" min={1} required value={tableForm.capacity} onChange={(e) => setTableForm((f) => ({ ...f, capacity: e.target.value }))} />
          </Field>
          <Button type="submit" variant="accent" loading={savingTable} className="w-full">Add table</Button>
        </form>
      </Modal>

      <Modal open={menuModal} onClose={() => setMenuModal(false)} title="Add menu item">
        <form onSubmit={handleAddMenu} className="space-y-4">
          <Field label="Item name" required>
            <Input required value={menuForm.name} onChange={(e) => setMenuForm((f) => ({ ...f, name: e.target.value }))} />
          </Field>
          <Field label="Description" required>
            <Textarea required rows={2} value={menuForm.description} onChange={(e) => setMenuForm((f) => ({ ...f, description: e.target.value }))} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Price (₹)" required>
              <Input type="number" min={0} required value={menuForm.price} onChange={(e) => setMenuForm((f) => ({ ...f, price: e.target.value }))} />
            </Field>
            <Field label="Category" required>
              <Input required list="categories" value={menuForm.category} onChange={(e) => setMenuForm((f) => ({ ...f, category: e.target.value }))} placeholder="Starters" />
              <datalist id="categories">
                <option value="Starters" />
                <option value="Main Course" />
                <option value="Desserts" />
                <option value="Beverages" />
              </datalist>
            </Field>
          </div>
          <Button type="submit" variant="accent" loading={savingMenu} className="w-full">Add item</Button>
        </form>
      </Modal>
    </div>
  );
}
