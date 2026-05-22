import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "../data/mockData";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-white/10 bg-[#001a3d]/95 backdrop-blur-xl transition-transform duration-300 ease-out lg:static lg:z-auto lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-white/10 p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]">
            <span className="text-sm font-black text-[#002D62]">FF</span>
          </div>
          <div>
            <p className="font-bold text-white">FacturaFlow</p>
            <p className="text-xs text-[#40E0D0]">IA Billing SaaS</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {navItems.map((item, i) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              whileHover={{ x: 4 }}
              onClick={onClose}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                item.active
                  ? "bg-gradient-to-r from-[#007BFF]/30 to-[#40E0D0]/20 text-white shadow-lg shadow-[#007BFF]/10"
                  : "text-white/50 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${
                  item.active ? "bg-[#40E0D0]" : "bg-white/20"
                }`}
              />
              {item.label}
            </motion.button>
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="rounded-xl bg-gradient-to-r from-[#7B1FA2]/30 to-[#007BFF]/20 p-3">
            <p className="text-xs font-semibold text-white">Plan Pro</p>
            <p className="mt-1 text-xs text-white/50">Factures illimitees + crypto</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "72%" }}
                transition={{ duration: 1.2, delay: 0.8 }}
                className="h-full rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
              />
            </div>
            <p className="mt-1 text-right text-xs text-[#40E0D0]">72% utilise</p>
          </div>
        </div>
      </aside>
    </>
  );
}
