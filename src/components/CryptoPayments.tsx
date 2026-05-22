import { motion } from "framer-motion";
import { cryptoTransactions } from "../data/mockData";

const coinColors: Record<string, string> = {
  BTC: "#F7931A",
  ETH: "#627EEA",
  USDC: "#2775CA",
};

export default function CryptoPayments() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">Paiements crypto</h3>
          <p className="text-xs text-white/50">Verification blockchain</p>
        </div>
        <span className="rounded-full bg-[#2E7D32]/30 px-2 py-1 text-xs font-medium text-[#92FE9D]">
          Actif
        </span>
      </div>
      <div className="space-y-3">
        {cryptoTransactions.map((tx, i) => (
          <motion.div
            key={tx.hash}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 + i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="rounded-xl border border-white/5 bg-white/5 p-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: coinColors[tx.coin] }}
                >
                  {tx.coin.slice(0, 1)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {tx.amount} {tx.coin}
                  </p>
                  <p className="text-xs text-white/40">{tx.fiat}</p>
                </div>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  tx.status === "confirme"
                    ? "bg-[#2E7D32]/30 text-[#92FE9D]"
                    : "bg-yellow-500/20 text-yellow-300"
                }`}
              >
                {tx.status === "confirme" ? "Confirme" : "En cours"}
              </span>
            </div>
            <p className="mt-2 font-mono text-xs text-white/30">{tx.hash}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
