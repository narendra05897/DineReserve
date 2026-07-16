import { AnimatePresence, motion } from "framer-motion";
import { Bell, BellOff, CalendarCheck, CalendarX, CheckCheck, Info } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getNotifications, markNotificationRead } from "../../api/notification.api";
import { formatRelativeTime } from "../../utils/format";

const ICONS = {
  reservation_created: CalendarCheck,
  reservation_cancelled: CalendarX,
  reservation_confirmed: CheckCheck,
  general: Info,
};

export default function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const ref = useRef(null);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  async function load() {
    try {
      const data = await getNotifications();
      setNotifications(data);
    } catch {
      // fail silently — non-critical widget
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const interval = setInterval(load, 45000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    function onClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  async function handleRead(id) {
    setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
    try {
      await markNotificationRead(id);
    } catch {
      load();
    }
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-full p-2 text-ink-600 hover:bg-ink-100"
        aria-label="Notifications"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-ember-500 px-1 text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 z-40 mt-2 w-80 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card-hover sm:w-96"
          >
            <div className="flex items-center justify-between border-b border-ink-100 px-4 py-3">
              <h4 className="font-display text-sm font-semibold text-ink-900">Notifications</h4>
              {unreadCount > 0 && <span className="text-xs text-ember-600">{unreadCount} new</span>}
            </div>

            <div className="max-h-96 overflow-y-auto">
              {loading ? (
                <div className="space-y-3 p-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-12 animate-pulse rounded-xl bg-ink-50" />
                  ))}
                </div>
              ) : notifications.length === 0 ? (
                <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
                  <BellOff size={22} className="text-ink-300" />
                  <p className="text-sm text-ink-400">You're all caught up</p>
                </div>
              ) : (
                notifications.map((n) => {
                  const Icon = ICONS[n.type] || Info;
                  return (
                    <button
                      key={n._id}
                      onClick={() => !n.isRead && handleRead(n._id)}
                      className={`flex w-full gap-3 border-b border-ink-50 px-4 py-3 text-left transition-colors last:border-0 hover:bg-ink-50 ${
                        !n.isRead ? "bg-ember-50/40" : ""
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                          !n.isRead ? "bg-ember-100 text-ember-600" : "bg-ink-100 text-ink-400"
                        }`}
                      >
                        <Icon size={15} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ink-900">{n.title}</p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-ink-500">{n.message}</p>
                        <p className="mt-1 text-[11px] text-ink-400">{formatRelativeTime(n.createdAt)}</p>
                      </div>
                      {!n.isRead && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ember-500" />}
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
