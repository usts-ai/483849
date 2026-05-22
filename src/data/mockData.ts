export const stats = [
  { label: "Revenus du mois", value: "48 920", suffix: "EUR", change: "+18,4%", positive: true },
  { label: "Factures emises", value: "127", suffix: "", change: "+12", positive: true },
  { label: "Paiements en attente", value: "8 340", suffix: "EUR", change: "-3,2%", positive: false },
  { label: "Taux de recouvrement", value: "94,7", suffix: "%", change: "+2,1%", positive: true },
];

export const revenueData = [
  { month: "Jan", amount: 28400 },
  { month: "Fev", amount: 32100 },
  { month: "Mar", amount: 29800 },
  { month: "Avr", amount: 38500 },
  { month: "Mai", amount: 41200 },
  { month: "Juin", amount: 48920 },
];

export const invoices = [
  { id: "FAC-2026-0847", client: "Studio Nova", amount: 4200, status: "payee", date: "20 mai 2026", method: "Stripe" },
  { id: "FAC-2026-0846", client: "TechStart SAS", amount: 8900, status: "en_attente", date: "19 mai 2026", method: "Crypto BTC" },
  { id: "FAC-2026-0845", client: "Agence Pixel", amount: 3150, status: "payee", date: "18 mai 2026", method: "Virement" },
  { id: "FAC-2026-0844", client: "Freelance Hub", amount: 1280, status: "retard", date: "12 mai 2026", method: "Stripe" },
  { id: "FAC-2026-0843", client: "Green Labs", amount: 6750, status: "payee", date: "10 mai 2026", method: "Crypto ETH" },
];

export const payments = [
  { label: "Stripe", percent: 52, color: "#007BFF" },
  { label: "Virement", percent: 28, color: "#40E0D0" },
  { label: "Crypto", percent: 20, color: "#7B1FA2" },
];

export const aiMetrics = [
  { label: "Factures generees par IA", value: 89, max: 127 },
  { label: "Temps moyen de creation", value: "42s", max: null },
  { label: "Precision suggestions", value: "97,3%", max: null },
];

export const cryptoTransactions = [
  { coin: "BTC", amount: "0,0842", fiat: "8 900 EUR", status: "confirme", hash: "0x7f3a...b2c1" },
  { coin: "ETH", amount: "2,15", fiat: "6 750 EUR", status: "confirme", hash: "0x9e2d...a4f8" },
  { coin: "USDC", amount: "1 200", fiat: "1 200 EUR", status: "en_cours", hash: "0x4b1c...d9e3" },
];

export const navItems = [
  { label: "Tableau de bord", active: true },
  { label: "Factures", active: false },
  { label: "Clients", active: false },
  { label: "Paiements", active: false },
  { label: "IA & Automatisation", active: false },
  { label: "Parametres", active: false },
];

export const notifications = [
  { text: "Paiement recu - Studio Nova", time: "il y a 2 min" },
  { text: "Facture recurrente generee", time: "il y a 1 h" },
  { text: "Verification blockchain validee", time: "il y a 3 h" },
];
