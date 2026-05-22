import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  suffix: string;
  change: string;
  positive: boolean;
  delay: number;
}

export default function StatCard({ label, value, suffix, change, positive, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-[#00C9FF]/20 to-[#92FE9D]/10 blur-2xl" />
      <p className="text-xs font-medium uppercase tracking-wider text-white/50">{label}</p>
      <div className="mt-2 flex items-baseline gap-1">
        <span className="text-2xl font-bold text-white sm:text-3xl">{value}</span>
        {suffix && <span className="text-sm text-[#40E0D0]">{suffix}</span>}
      </div>
      <span
        className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${
          positive ? "bg-[#2E7D32]/30 text-[#92FE9D]" : "bg-red-500/20 text-red-300"
        }`}
      >
        {change}
      </span>
    </motion.div>
  );
}
