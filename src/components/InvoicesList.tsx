import { motion } from "framer-motion";
import { invoices } from "../data/mockData";

const statusStyles: Record<string, string> = {
  payee: "bg-[#2E7D32]/30 text-[#92FE9D]",
  en_attente: "bg-[#FF6600]/20 text-orange-300",
  retard: "bg-red-500/20 text-red-300",
};

const statusLabels: Record<string, string> = {
  payee: "Payee",
  en_attente: "En attente",
  retard: "En retard",
};

export default function InvoicesList() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Factures recentes</h3>
        <button className="text-xs font-medium text-[#40E0D0] transition-colors hover:text-[#92FE9D]">
          Voir tout
        </button>
      </div>
      <div className="space-y-3">
        {invoices.map((inv, i) => (
          <motion.div
            key={inv.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.08 }}
            whileHover={{ x: 4, backgroundColor: "rgba(255,255,255,0.08)" }}
            className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/5 p-3 transition-colors sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{inv.client}</p>
              <p className="text-xs text-white/40">{inv.id} - {inv.date}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-white">
                {inv.amount.toLocaleString("fr-FR")} EUR
              </span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusStyles[inv.status]}`}>
                {statusLabels[inv.status]}
              </span>
              <span className="hidden text-xs text-white/40 sm:inline">{inv.method}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
