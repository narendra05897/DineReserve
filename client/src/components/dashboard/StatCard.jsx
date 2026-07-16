import { motion } from "framer-motion";

export default function StatCard({ label, value, icon: Icon, accent = "ink", trend }) {
  const accents = {
    ink: "bg-ink-50 text-ink-700",
    ember: "bg-ember-50 text-ember-600",
    gold: "bg-gold-50 text-gold-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-surface flex items-start justify-between p-5"
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-ink-400">{label}</p>
        <p className="mt-2 font-display text-3xl font-semibold text-ink-900">{value}</p>
        {trend && <p className="mt-1 text-xs text-emerald-600">{trend}</p>}
      </div>
      {Icon && (
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${accents[accent]}`}>
          <Icon size={20} />
        </div>
      )}
    </motion.div>
  );
}
