import { motion } from "framer-motion";
import { payments } from "../data/mockData";

export default function PaymentTracker() {
  let offset = 0;
  const circles = payments.map((p, i) => {
    const el = (
      <motion.circle
        key={p.label}
        cx="50"
        cy="50"
        r="40"
        fill="none"
        stroke={p.color}
        strokeWidth="12"
        strokeDasharray={`${p.percent} ${100 - p.percent}`}
        strokeDashoffset={-offset}
        initial={{ strokeDasharray: "0 100" }}
        animate={{ strokeDasharray: `${p.percent} ${100 - p.percent}` }}
        transition={{ duration: 1, delay: 0.6 + i * 0.2 }}
      />
    );
    offset += p.percent;
    return el;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
    >
      <h3 className="mb-4 text-lg font-semibold text-white">Repartition des paiements</h3>
      <div className="relative mx-auto mb-6 h-36 w-36">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          {circles}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-white">100%</span>
          <span className="text-xs text-white/50">couverture</span>
        </div>
      </div>
      <div className="space-y-3">
        {payments.map((p, i) => (
          <motion.div
            key={p.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 + i * 0.1 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-sm text-white/70">{p.label}</span>
            </div>
            <span className="text-sm font-semibold text-white">{p.percent}%</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
