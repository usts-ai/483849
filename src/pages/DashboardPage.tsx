import { useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";
import HeroBanner from "../components/HeroBanner";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import InvoicesList from "../components/InvoicesList";
import PaymentTracker from "../components/PaymentTracker";
import AIInsights from "../components/AIInsights";
import CryptoPayments from "../components/CryptoPayments";
import { stats } from "../data/mockData";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#002D62] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#007BFF]/20 blur-[120px]" />
        <div className="absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-[#7B1FA2]/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#40E0D0]/10 blur-[100px]" />
      </div>

      <div className="relative flex min-h-screen">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

          <main className="flex-1 overflow-x-hidden px-4 py-6 sm:px-6">
            <HeroBanner />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              {stats.map((s, i) => (
                <StatCard key={s.label} {...s} delay={0.1 + i * 0.1} />
              ))}
            </motion.div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RevenueChart />
              </div>
              <PaymentTracker />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <InvoicesList />
              </div>
              <div className="space-y-6">
                <AIInsights />
                <CryptoPayments />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {[
                {
                  img: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=200&fit=crop",
                  title: "Paiements Stripe",
                  desc: "12 transactions ce mois",
                },
                {
                  img: "https://images.unsplash.com/photo-1639762681485-074b7f938c0a?w=400&h=200&fit=crop",
                  title: "Crypto & Blockchain",
                  desc: "3 confirmations en attente",
                },
                {
                  img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=200&fit=crop",
                  title: "Export & PDF",
                  desc: "27 factures exportees",
                },
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -6 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10"
                >
                  <img
                    src={card.img}
                    alt=""
                    className="h-32 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-36"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002D62] to-transparent" />
                  <div className="absolute bottom-0 p-4">
                    <h4 className="font-semibold text-white">{card.title}</h4>
                    <p className="text-xs text-white/60">{card.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}
