import { motion } from "framer-motion";
import { aiMetrics } from "../data/mockData";

export default function AIInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.55 }}
      className="relative overflow-hidden rounded-2xl border border-[#7B1FA2]/30 bg-gradient-to-br from-[#7B1FA2]/20 to-[#007BFF]/10 p-5 backdrop-blur-xl"
    >
      <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-[#7B1FA2]/20 blur-3xl" />
      <div className="mb-4 flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#7B1FA2] to-[#007BFF] text-xs font-bold text-white">
          IA
        </span>
        <div>
          <h3 className="text-lg font-semibold text-white">Assistant IA Gemini</h3>
          <p className="text-xs text-white/50">Generation et suivi automatises</p>
        </div>
      </div>
      <div className="space-y-4">
        {aiMetrics.map((m, i) => (
          <div key={m.label}>
            <div className="mb-1 flex justify-between text-sm">
              <span className="text-white/70">{m.label}</span>
              <span className="font-semibold text-[#40E0D0]">{m.value}</span>
            </div>
            {m.max && (
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(Number(m.value) / m.max) * 100}%` }}
                  transition={{ duration: 1, delay: 0.6 + i * 0.15 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0]"
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="mt-4 w-full rounded-xl bg-gradient-to-r from-[#7B1FA2] to-[#007BFF] py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#7B1FA2]/30"
      >
        Generer une facture avec IA
      </motion.button>
    </motion.div>
  );
}
