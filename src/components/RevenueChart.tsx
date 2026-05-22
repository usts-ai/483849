import { motion } from "framer-motion";
import { revenueData } from "../data/mockData";

const maxAmount = Math.max(...revenueData.map((d) => d.amount));

export default function RevenueChart() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-white">Evolution des revenus</h3>
          <p className="text-sm text-white/50">6 derniers mois</p>
        </div>
        <div className="flex gap-2">
          {["Mois", "Trimestre", "Annee"].map((tab, i) => (
            <button
              key={tab}
              className={`rounded-lg px-3 py-1 text-xs font-medium transition-all ${
                i === 0
                  ? "bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-[#002D62]"
                  : "text-white/50 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="flex h-48 items-end justify-between gap-2 sm:h-56 sm:gap-3">
        {revenueData.map((item, i) => {
          const height = (item.amount / maxAmount) * 100;
          return (
            <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.1, ease: "easeOut" }}
                className="relative w-full min-h-[4px] rounded-t-lg bg-gradient-to-t from-[#007BFF] via-[#40E0D0] to-[#92FE9D] group cursor-pointer"
                whileHover={{ filter: "brightness(1.2)" }}
              >
                <motion.span
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-[#002D62] px-2 py-1 text-xs text-white shadow-lg"
                >
                  {item.amount.toLocaleString("fr-FR")} EUR
                </motion.span>
              </motion.div>
              <span className="text-xs text-white/50">{item.month}</span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
