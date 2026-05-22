import { motion } from "framer-motion";

export default function HeroBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative mb-6 overflow-hidden rounded-2xl border border-white/10"
    >
      <motion.img
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        src="https://images.unsplash.com/photo-1554224155-6726b83ff858?w=1200&h=400&fit=crop"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#002D62]/95 via-[#002D62]/80 to-[#007BFF]/60" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="relative flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="mb-2 inline-block rounded-full bg-[#40E0D0]/20 px-3 py-1 text-xs font-semibold text-[#40E0D0]">
              Powered by Gemini IA
            </span>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Vos factures,
              <span className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent">
                {" "}intelligentes
              </span>
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/60 sm:text-base">
              Generez, suivez et encaissez vos factures en EUR ou crypto. Verification blockchain integree.
            </p>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex flex-wrap gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,201,255,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] px-5 py-2.5 text-sm font-bold text-[#002D62]"
          >
            Nouvelle facture
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm"
          >
            Exporter PDF
          </motion.button>
        </motion.div>
      </div>
      <motion.div
        animate={{ x: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute bottom-4 right-4 hidden rounded-xl border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-md sm:block"
      >
        <p className="text-xs text-white/50">Dernier paiement</p>
        <p className="text-sm font-bold text-[#92FE9D]">+4 200 EUR</p>
      </motion.div>
    </motion.div>
  );
}
