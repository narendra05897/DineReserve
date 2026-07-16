import { CalendarCheck2, CheckCircle2, Store, Users, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getAdminDashboard, getAnalytics, getPopularRestaurants } from "../../api/dashboard.api";
import ChartCard from "../../components/dashboard/ChartCard";
import StatCard from "../../components/dashboard/StatCard";
import { StatCardSkeleton } from "../../components/common/Skeleton";
import { formatShortDate, formatTime } from "../../utils/format";
import { Link } from "react-router-dom";

const STATUS_COLORS = { booked: "#f8501c", completed: "#0f6e56", cancelled: "#9fadb9" };

export default function AdminDashboard() {
  const [overview, setOverview] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAdminDashboard(), getAnalytics(), getPopularRestaurants()])
      .then(([o, a, p]) => {
        setOverview(o);
        setAnalytics(a);
        setPopular(p);
      })
      .catch(() => toast.error("Couldn't load dashboard data."))
      .finally(() => setLoading(false));
  }, []);

  const statusData = (analytics?.reservationsByStatus || []).map((s) => ({
    name: s._id,
    value: s.count,
  }));

  const dailyData = (analytics?.reservationsPerDay || []).map((d) => ({
    date: formatShortDate(d._id),
    reservations: d.count,
  }));

  const peakHours = (analytics?.peakBookingHours || []).slice(0, 6).map((h) => ({
    time: formatTime(h._id),
    count: h.count,
  }));

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-ink-900">Overview</h1>
      <p className="mt-1 text-sm text-ink-500">A pulse on every table across the platform.</p>
      <Link
  to="/admin/scan"
  className="inline-flex items-center rounded-md bg-orange-500 px-4 py-2 text-white font-medium"
>
  Scan QR
</Link>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          <>
            <StatCard label="Restaurants" value={overview?.totalRestaurants ?? 0} icon={Store} accent="ink" />
            <StatCard label="Total reservations" value={overview?.totalReservations ?? 0} icon={CalendarCheck2} accent="ember" />
            <StatCard label="Customers" value={overview?.totalCustomers ?? 0} icon={Users} accent="gold" />
            <StatCard label="Today's bookings" value={overview?.todayReservations ?? 0} icon={CheckCircle2} accent="emerald" />
          </>
        )}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <ChartCard title="Reservations over time" subtitle="Daily booking volume" className="lg:col-span-2">
          {dailyData.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-400">No booking data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ec" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#6d8093" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6d8093" }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #e4e8ec", fontSize: 12 }}
                  cursor={{ fill: "#f4f6f8" }}
                />
                <Bar dataKey="reservations" fill="#f8501c" radius={[6, 6, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        <ChartCard title="Status breakdown" subtitle="Booked vs completed vs cancelled">
          {statusData.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-400">No data yet.</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={78} paddingAngle={2}>
                    {statusData.map((entry) => (
                      <Cell key={entry.name} fill={STATUS_COLORS[entry.name] || "#9fadb9"} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e4e8ec", fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-2 flex flex-wrap justify-center gap-3 text-xs">
                {statusData.map((s) => (
                  <div key={s.name} className="flex items-center gap-1.5 capitalize text-ink-600">
                    <span className="h-2 w-2 rounded-full" style={{ background: STATUS_COLORS[s.name] || "#9fadb9" }} />
                    {s.name} ({s.value})
                  </div>
                ))}
              </div>
            </>
          )}
        </ChartCard>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <ChartCard title="Peak booking hours" subtitle="Most requested time slots" className="lg:col-span-2">
          {peakHours.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-400">No data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={peakHours} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e8ec" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#6d8093" }} axisLine={false} tickLine={false} allowDecimals={false} />
                <YAxis dataKey="time" type="category" tick={{ fontSize: 11, fill: "#6d8093" }} axisLine={false} tickLine={false} width={70} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #e4e8ec", fontSize: 12 }} cursor={{ fill: "#f4f6f8" }} />
                <Bar dataKey="count" fill="#c9992e" radius={[0, 6, 6, 0]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        <ChartCard title="Top restaurants" subtitle="By reservation count">
          {popular.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-400">No data yet.</p>
          ) : (
            <ul className="space-y-3">
              {popular.map((p, i) => (
                <li key={p._id} className="flex items-center justify-between gap-2 text-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-100 text-xs font-semibold text-ink-600">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-medium text-ink-900">{p.name}</p>
                      <p className="text-xs text-ink-400">{p.location}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-ember-600">{p.reservations}</span>
                </li>
              ))}
            </ul>
          )}
        </ChartCard>
      </div>
    </div>
  );
}
