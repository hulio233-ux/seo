import { useState, useEffect, useCallback } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ReferenceLine, Legend, RadarChart, PolarGrid, PolarAngleAxis, Radar, Cell
} from "recharts";
import {
  TrendingUp, TrendingDown, Activity, AlertTriangle, CheckCircle2,
  XCircle, Clock, Zap, Brain, BarChart3, Target, RefreshCw,
  ArrowUpRight, ArrowDownRight, Wifi, WifiOff, Settings,
  Shield, DollarSign, Award, Eye, ChevronUp, ChevronDown,
  Layers, Globe, Cpu, Bell, Filter
} from "lucide-react";

// ─── Types ─────────────────────────────────────────────────────────────────

interface Account {
  id: string;
  number: string;
  broker: string;
  type: string;
  server: string;
  currency: string;
  balance: number;
  equity: number;
  margin: number;
  freeMargin: number;
  marginLevel: number;
  openTrades: number;
  dailyPL: number;
  totalPL: number;
  drawdown: number;
  winRate: number;
  status: "trading" | "idle" | "warning" | "error";
  riskLevel: "low" | "medium" | "high" | "critical";
  leverage: string;
  connected: boolean;
  strategy: string;
  profitFactor: number;
  sharpeRatio: number;
}

interface Position {
  ticket: number;
  accountId: string;
  accountNumber: string;
  symbol: string;
  type: "BUY" | "SELL";
  volume: number;
  openPrice: number;
  currentPrice: number;
  stopLoss: number;
  takeProfit: number;
  profit: number;
  swap: number;
  openTime: string;
  duration: string;
}

interface Recommendation {
  id: string;
  priority: "critical" | "high" | "medium" | "low";
  accountId?: string;
  type: "risk" | "trade" | "strategy" | "portfolio";
  title: string;
  description: string;
  action: string;
  confidence: number;
  expectedGain: string;
}

// ─── Mock Data Generators ───────────────────────────────────────────────────

const ACCOUNTS_INITIAL: Account[] = [
  {
    id: "acc1", number: "40521834", broker: "IC Markets", type: "ECN",
    server: "ICMarketsSC-Demo01", currency: "USD", balance: 18420.50,
    equity: 19105.30, margin: 680.40, freeMargin: 18424.90, marginLevel: 2809.5,
    openTrades: 4, dailyPL: 684.80, totalPL: 3420.50, drawdown: 2.1,
    winRate: 71.4, status: "trading", riskLevel: "low", leverage: "1:500",
    connected: true, strategy: "Trend Following", profitFactor: 2.34, sharpeRatio: 1.87
  },
  {
    id: "acc2", number: "38291047", broker: "Pepperstone", type: "Razor",
    server: "PepperstoneLtd-Demo02", currency: "USD", balance: 24750.00,
    equity: 24190.55, margin: 1240.80, freeMargin: 22949.75, marginLevel: 1950.2,
    openTrades: 6, dailyPL: -559.45, totalPL: 4750.00, drawdown: 4.8,
    winRate: 62.3, status: "trading", riskLevel: "medium", leverage: "1:200",
    connected: true, strategy: "Scalping", profitFactor: 1.78, sharpeRatio: 1.42
  },
  {
    id: "acc3", number: "55102938", broker: "FTMO", type: "Challenge",
    server: "FTMO-Server3", currency: "EUR", balance: 100000.00,
    equity: 102840.00, margin: 3100.00, freeMargin: 99740.00, marginLevel: 3317.4,
    openTrades: 3, dailyPL: 2840.00, totalPL: 2840.00, drawdown: 1.2,
    winRate: 78.6, status: "trading", riskLevel: "low", leverage: "1:100",
    connected: true, strategy: "Swing Trading", profitFactor: 3.12, sharpeRatio: 2.31
  },
  {
    id: "acc4", number: "72048193", broker: "XM Group", type: "Ultra Low",
    server: "XM-Server4", currency: "USD", balance: 5600.00,
    equity: 5421.30, margin: 560.00, freeMargin: 4861.30, marginLevel: 968.1,
    openTrades: 2, dailyPL: -178.70, totalPL: 600.00, drawdown: 8.3,
    winRate: 55.0, status: "warning", riskLevel: "high", leverage: "1:888",
    connected: true, strategy: "Grid Trading", profitFactor: 1.21, sharpeRatio: 0.84
  },
  {
    id: "acc5", number: "61938274", broker: "Exness", type: "Pro",
    server: "Exness-Server5", currency: "USD", balance: 12300.00,
    equity: 12875.60, margin: 820.50, freeMargin: 12055.10, marginLevel: 1569.2,
    openTrades: 5, dailyPL: 575.60, totalPL: 2300.00, drawdown: 3.4,
    winRate: 68.9, status: "trading", riskLevel: "low", leverage: "1:2000",
    connected: true, strategy: "News Trading", profitFactor: 2.05, sharpeRatio: 1.63
  },
  {
    id: "acc6", number: "49382710", broker: "FP Markets", type: "Raw",
    server: "FPMarkets-Live6", currency: "AUD", balance: 8900.00,
    equity: 9145.20, margin: 445.00, freeMargin: 8700.20, marginLevel: 2055.1,
    openTrades: 3, dailyPL: 245.20, totalPL: 900.00, drawdown: 5.1,
    winRate: 64.7, status: "trading", riskLevel: "medium", leverage: "1:500",
    connected: true, strategy: "Breakout", profitFactor: 1.89, sharpeRatio: 1.25
  },
  {
    id: "acc7", number: "83047562", broker: "Tickmill", type: "Pro",
    server: "Tickmill-Live7", currency: "GBP", balance: 31500.00,
    equity: 30102.40, margin: 2100.00, freeMargin: 28002.40, marginLevel: 1433.4,
    openTrades: 7, dailyPL: -1397.60, totalPL: 1500.00, drawdown: 9.2,
    winRate: 58.1, status: "warning", riskLevel: "high", leverage: "1:300",
    connected: true, strategy: "Mean Reversion", profitFactor: 1.45, sharpeRatio: 1.01
  },
  {
    id: "acc8", number: "27593840", broker: "BlackBull Markets", type: "ECN",
    server: "BlackBull-Live8", currency: "USD", balance: 7250.00,
    equity: 7380.90, margin: 362.50, freeMargin: 7018.40, marginLevel: 2035.4,
    openTrades: 2, dailyPL: 130.90, totalPL: 1250.00, drawdown: 2.8,
    winRate: 73.3, status: "idle", riskLevel: "low", leverage: "1:500",
    connected: true, strategy: "Carry Trade", profitFactor: 2.67, sharpeRatio: 1.94
  },
  {
    id: "acc9", number: "94721038", broker: "Vantage", type: "STP",
    server: "Vantage-Server9", currency: "USD", balance: 3200.00,
    equity: 2940.15, margin: 320.00, freeMargin: 2620.15, marginLevel: 918.8,
    openTrades: 4, dailyPL: -259.85, totalPL: -800.00, drawdown: 14.7,
    winRate: 42.8, status: "warning", riskLevel: "critical", leverage: "1:500",
    connected: true, strategy: "Martingale", profitFactor: 0.87, sharpeRatio: -0.42
  },
  {
    id: "acc10", number: "36018492", broker: "Admirals", type: "Trade.MT5",
    server: "Admirals-Live10", currency: "EUR", balance: 15800.00,
    equity: 16245.70, margin: 790.00, freeMargin: 15455.70, marginLevel: 2056.4,
    openTrades: 3, dailyPL: 445.70, totalPL: 5800.00, drawdown: 1.9,
    winRate: 74.2, status: "trading", riskLevel: "low", leverage: "1:500",
    connected: true, strategy: "Portfolio", profitFactor: 2.91, sharpeRatio: 2.08
  }
];

const POSITIONS_INITIAL: Position[] = [
  { ticket: 100451, accountId: "acc1", accountNumber: "40521834", symbol: "EURUSD", type: "BUY", volume: 0.50, openPrice: 1.08412, currentPrice: 1.08635, stopLoss: 1.08100, takeProfit: 1.09200, profit: 111.50, swap: -1.20, openTime: "2026-03-06 08:14", duration: "4h 22m" },
  { ticket: 100452, accountId: "acc1", accountNumber: "40521834", symbol: "GBPUSD", type: "SELL", volume: 0.30, openPrice: 1.27340, currentPrice: 1.27105, stopLoss: 1.27800, takeProfit: 1.26500, profit: 70.50, swap: -0.80, openTime: "2026-03-06 09:45", duration: "2h 51m" },
  { ticket: 100453, accountId: "acc1", accountNumber: "40521834", symbol: "USDJPY", type: "BUY", volume: 0.20, openPrice: 151.820, currentPrice: 151.945, stopLoss: 151.200, takeProfit: 153.000, profit: 16.50, swap: 0.50, openTime: "2026-03-06 11:30", duration: "1h 06m" },
  { ticket: 100454, accountId: "acc1", accountNumber: "40521834", symbol: "GOLD", type: "BUY", volume: 0.10, openPrice: 2312.40, currentPrice: 2318.75, stopLoss: 2295.00, takeProfit: 2350.00, profit: 63.50, swap: -2.10, openTime: "2026-03-06 07:20", duration: "5h 16m" },
  { ticket: 100481, accountId: "acc2", accountNumber: "38291047", symbol: "AUDUSD", type: "SELL", volume: 1.00, openPrice: 0.65840, currentPrice: 0.65910, stopLoss: 0.66200, takeProfit: 0.65200, profit: -70.00, swap: -1.50, openTime: "2026-03-06 06:10", duration: "6h 26m" },
  { ticket: 100482, accountId: "acc2", accountNumber: "38291047", symbol: "USDCAD", type: "BUY", volume: 0.50, openPrice: 1.34210, currentPrice: 1.34060, stopLoss: 1.33700, takeProfit: 1.35000, profit: -75.00, swap: 0.30, openTime: "2026-03-06 10:15", duration: "2h 21m" },
  { ticket: 100483, accountId: "acc2", accountNumber: "38291047", symbol: "EURUSD", type: "SELL", volume: 2.00, openPrice: 1.08790, currentPrice: 1.08635, stopLoss: 1.09200, takeProfit: 1.08000, profit: 310.00, swap: -3.20, openTime: "2026-03-06 05:30", duration: "7h 06m" },
  { ticket: 100484, accountId: "acc2", accountNumber: "38291047", symbol: "NZDUSD", type: "BUY", volume: 0.80, openPrice: 0.60120, currentPrice: 0.60080, stopLoss: 0.59700, takeProfit: 0.60800, profit: -32.00, swap: -0.60, openTime: "2026-03-06 11:00", duration: "1h 36m" },
  { ticket: 100520, accountId: "acc3", accountNumber: "55102938", symbol: "GBPJPY", type: "BUY", volume: 1.00, openPrice: 192.410, currentPrice: 193.120, stopLoss: 191.500, takeProfit: 195.000, profit: 470.00, swap: 2.80, openTime: "2026-03-05 15:30", duration: "21h 06m" },
  { ticket: 100521, accountId: "acc3", accountNumber: "55102938", symbol: "DAX40", type: "BUY", volume: 0.50, openPrice: 18420.0, currentPrice: 18465.0, stopLoss: 18300.0, takeProfit: 18700.0, profit: 225.00, swap: -8.50, openTime: "2026-03-06 09:00", duration: "3h 36m" },
  { ticket: 100522, accountId: "acc3", accountNumber: "55102938", symbol: "BTCUSD", type: "SELL", volume: 0.10, openPrice: 67850.0, currentPrice: 67420.0, stopLoss: 68500.0, takeProfit: 66000.0, profit: 430.00, swap: -12.00, openTime: "2026-03-06 08:00", duration: "4h 36m" },
  { ticket: 100560, accountId: "acc5", accountNumber: "61938274", symbol: "XAUUSD", type: "BUY", volume: 0.30, openPrice: 2305.10, currentPrice: 2318.75, stopLoss: 2280.00, takeProfit: 2360.00, profit: 204.75, swap: -6.30, openTime: "2026-03-05 20:00", duration: "16h 36m" },
  { ticket: 100561, accountId: "acc5", accountNumber: "61938274", symbol: "EURUSD", type: "BUY", volume: 1.50, openPrice: 1.08520, currentPrice: 1.08635, stopLoss: 1.08100, takeProfit: 1.09500, profit: 172.50, swap: -2.25, openTime: "2026-03-06 07:45", duration: "4h 51m" },
];

const RECOMMENDATIONS: Recommendation[] = [
  {
    id: "r1", priority: "critical", accountId: "acc9",
    type: "risk", title: "Критический риск: аккаунт 94721038",
    description: "Уровень маржи упал ниже 1000%. Мартингейл с 14.7% просадкой. Немедленное вмешательство необходимо.",
    action: "Закрыть убыточные позиции немедленно",
    confidence: 97, expectedGain: "Защита $459.85"
  },
  {
    id: "r2", priority: "critical", accountId: "acc7",
    type: "risk", title: "Высокая просадка: Tickmill 83047562",
    description: "9.2% просадка при открытых 7 позициях против тренда. Стратегия mean reversion не работает в текущих условиях.",
    action: "Сократить объёмы на 50%, установить жёсткие стопы",
    confidence: 89, expectedGain: "Снижение риска на 40%"
  },
  {
    id: "r3", priority: "high", accountId: "acc4",
    type: "strategy", title: "Grid Trading в зоне риска",
    description: "XM аккаунт 72048193 использует сетку при сильном тренде. USD/JPY в восходящем канале — сетка ловит каждый откат.",
    action: "Приостановить grid бота до коррекции",
    confidence: 82, expectedGain: "Предотвращение -$400"
  },
  {
    id: "r4", priority: "high", type: "portfolio",
    title: "Диверсификация: чрезмерная экспозиция EUR",
    description: "4 из 10 аккаунтов имеют BUY EUR позиции. Корреляция портфеля 78%. Новости ЕЦБ в 15:00 — высокий риск.",
    action: "Захеджировать EUR позиции через EURJPY SELL",
    confidence: 76, expectedGain: "Снижение корреляции до 45%"
  },
  {
    id: "r5", priority: "high", accountId: "acc2",
    type: "trade", title: "Скальпинг: оптимальное время упущено",
    description: "Pepperstone аккаунт торгует AUDUSD и NZDUSD в период низкой волатильности. ATR на 4H минимален за 2 недели.",
    action: "Перенести скальпинг на открытие Лондонской сессии (10:00 UTC+3)",
    confidence: 71, expectedGain: "+$180 улучшение"
  },
  {
    id: "r6", priority: "medium", type: "trade",
    title: "Возможность: GBPJPY пробой уровня",
    description: "FTMO аккаунт уже в позиции. Анализ ключевых уровней: 193.50 — сильное сопротивление. RSI 68, MACD бычий.",
    action: "Добавить 0.5 лота при пробое 193.50",
    confidence: 68, expectedGain: "+$650 потенциал"
  },
  {
    id: "r7", priority: "medium", type: "portfolio",
    title: "Реинвестирование прибыли FTMO",
    description: "FTMO Challenge достиг 102.8% цели. Прибыль $2,840 готова к выводу. Условия позволяют открыть реальный счёт.",
    action: "Вывести прибыль и подать заявку на FTMO Funded",
    confidence: 95, expectedGain: "$200,000 аккаунт"
  },
  {
    id: "r8", priority: "low", type: "strategy",
    title: "Оптимизация: Admirals показывает лучшие результаты",
    description: "Аккаунт 36018492 с портфельной стратегией: Sharpe 2.08, PF 2.91, просадка 1.9%. Лучшие показатели из всех.",
    action: "Увеличить капитал до $25,000 для масштабирования",
    confidence: 88, expectedGain: "+$2,300/мес прогноз"
  }
];

// ─── Chart Data ─────────────────────────────────────────────────────────────

function generateEquityCurve() {
  const data = [];
  let equity = 185000;
  const today = new Date("2026-03-06");
  for (let i = 44; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const change = (Math.random() - 0.38) * 3200;
    equity = Math.max(175000, equity + change);
    data.push({
      date: d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" }),
      equity: Math.round(equity),
      actual: true
    });
  }
  // Forecast for next 14 days
  let forecastEquity = equity;
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const change = (Math.random() - 0.3) * 2800;
    forecastEquity = forecastEquity + change + 400;
    data.push({
      date: d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" }),
      equity: null,
      forecast: Math.round(forecastEquity),
      forecastLow: Math.round(forecastEquity - 3500),
      forecastHigh: Math.round(forecastEquity + 3500),
      actual: false
    });
  }
  return data;
}

function generateDailyPL() {
  const data = [];
  const today = new Date("2026-03-06");
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const pl = (Math.random() - 0.35) * 4000;
    data.push({
      date: d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" }),
      pl: Math.round(pl),
      positive: pl >= 0
    });
  }
  return data;
}

const CURRENCY_EXPOSURE = [
  { pair: "EUR/USD", long: 285000, short: 142000, net: 143000 },
  { pair: "GBP/USD", long: 95000, short: 48000, net: 47000 },
  { pair: "USD/JPY", long: 76000, short: 120000, net: -44000 },
  { pair: "XAU/USD", long: 92000, short: 0, net: 92000 },
  { pair: "GBP/JPY", long: 130000, short: 0, net: 130000 },
  { pair: "AUD/USD", long: 42000, short: 98000, net: -56000 },
  { pair: "BTC/USD", long: 0, short: 67000, net: -67000 },
  { pair: "DAX 40", long: 46000, short: 0, net: 46000 },
];

const RADAR_DATA = [
  { metric: "Доходность", A: 85 },
  { metric: "Стабильность", A: 72 },
  { metric: "Риск-менедж", A: 68 },
  { metric: "Диверсиф-я", A: 61 },
  { metric: "Выполнение", A: 91 },
  { metric: "Дисциплина", A: 79 },
];

// ─── Helper Components ──────────────────────────────────────────────────────

const fmt = (n: number, decimals = 2) =>
  new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);

const fmtCurrency = (n: number, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 2 }).format(n);

function StatusBadge({ status }: { status: Account["status"] }) {
  const cfg = {
    trading: { color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", dot: "bg-emerald-400 animate-pulse", label: "Торгует" },
    idle:    { color: "bg-slate-500/20 text-slate-400 border-slate-500/30", dot: "bg-slate-400", label: "Ожидание" },
    warning: { color: "bg-amber-500/20 text-amber-400 border-amber-500/30", dot: "bg-amber-400 animate-pulse", label: "Внимание" },
    error:   { color: "bg-red-500/20 text-red-400 border-red-500/30", dot: "bg-red-400 animate-pulse", label: "Ошибка" },
  }[status];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${cfg.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function RiskBadge({ level }: { level: Account["riskLevel"] }) {
  const cfg = {
    low:      "bg-emerald-500/10 text-emerald-400",
    medium:   "bg-blue-500/10 text-blue-400",
    high:     "bg-amber-500/10 text-amber-400",
    critical: "bg-red-500/10 text-red-400",
  }[level];
  const labels = { low: "Низкий", medium: "Средний", high: "Высокий", critical: "Критич." };
  return <span className={`px-2 py-0.5 rounded text-xs font-medium ${cfg}`}>{labels[level]}</span>;
}

function PriorityIcon({ priority }: { priority: Recommendation["priority"] }) {
  if (priority === "critical") return <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />;
  if (priority === "high") return <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />;
  if (priority === "medium") return <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />;
  return <div className="w-2.5 h-2.5 rounded-full bg-slate-500" />;
}

function KpiCard({ label, value, change, changeLabel, icon: Icon, color = "emerald" }: {
  label: string; value: string; change?: number; changeLabel?: string;
  icon: React.ElementType; color?: string;
}) {
  const colorMap: Record<string, string> = {
    emerald: "text-emerald-400 bg-emerald-500/10",
    blue: "text-blue-400 bg-blue-500/10",
    purple: "text-purple-400 bg-purple-500/10",
    amber: "text-amber-400 bg-amber-500/10",
    red: "text-red-400 bg-red-500/10",
    cyan: "text-cyan-400 bg-cyan-500/10",
  };
  const iconCls = colorMap[color] || colorMap.emerald;
  const isPos = change !== undefined ? change >= 0 : null;
  return (
    <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 flex flex-col gap-3 hover:border-slate-600/70 transition-all group">
      <div className="flex items-center justify-between">
        <span className="text-slate-400 text-sm font-medium">{label}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconCls}`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="text-2xl font-bold text-white font-mono tracking-tight">{value}</div>
      {change !== undefined && (
        <div className={`flex items-center gap-1 text-sm ${isPos ? "text-emerald-400" : "text-red-400"}`}>
          {isPos ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
          <span className="font-medium">{isPos ? "+" : ""}{fmt(change, 2)}%</span>
          {changeLabel && <span className="text-slate-500 text-xs">{changeLabel}</span>}
        </div>
      )}
    </div>
  );
}

// ─── Account Card ──────────────────────────────────────────────────────────

function AccountCard({ account, onClick, selected }: {
  account: Account; onClick: () => void; selected: boolean;
}) {
  const isProfit = account.dailyPL >= 0;
  const plColor = isProfit ? "text-emerald-400" : "text-red-400";
  const equityVsBalance = ((account.equity - account.balance) / account.balance) * 100;
  const borderCls = selected
    ? "border-blue-500/60 bg-slate-800/90"
    : account.riskLevel === "critical"
    ? "border-red-500/40 bg-slate-800/50 hover:border-red-500/60"
    : account.riskLevel === "high"
    ? "border-amber-500/30 bg-slate-800/50 hover:border-amber-500/50"
    : "border-slate-700/50 bg-slate-800/50 hover:border-slate-600/70";

  return (
    <div
      onClick={onClick}
      className={`border rounded-xl p-4 cursor-pointer transition-all duration-200 ${borderCls}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-white font-semibold text-sm">{account.broker}</span>
            {account.connected ? (
              <Wifi className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <WifiOff className="w-3.5 h-3.5 text-red-400" />
            )}
          </div>
          <div className="text-slate-500 text-xs font-mono mt-0.5">#{account.number} · {account.type}</div>
        </div>
        <StatusBadge status={account.status} />
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-3">
        <div>
          <div className="text-slate-500 text-xs">Баланс</div>
          <div className="text-white text-sm font-mono font-semibold">
            {fmtCurrency(account.balance, account.currency)}
          </div>
        </div>
        <div>
          <div className="text-slate-500 text-xs">Эквити</div>
          <div className={`text-sm font-mono font-semibold ${equityVsBalance >= 0 ? "text-emerald-400" : "text-red-400"}`}>
            {fmtCurrency(account.equity, account.currency)}
          </div>
        </div>
        <div>
          <div className="text-slate-500 text-xs">P&L сегодня</div>
          <div className={`text-sm font-mono font-semibold ${plColor}`}>
            {isProfit ? "+" : ""}{fmtCurrency(account.dailyPL, account.currency)}
          </div>
        </div>
        <div>
          <div className="text-slate-500 text-xs">Просадка</div>
          <div className={`text-sm font-mono font-semibold ${account.drawdown > 10 ? "text-red-400" : account.drawdown > 5 ? "text-amber-400" : "text-slate-300"}`}>
            -{fmt(account.drawdown, 1)}%
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Activity className="w-3 h-3" />
            {account.openTrades} поз.
          </span>
          <span>WR {fmt(account.winRate, 0)}%</span>
        </div>
        <RiskBadge level={account.riskLevel} />
      </div>

      {/* Margin level bar */}
      <div className="mt-2">
        <div className="flex justify-between text-xs text-slate-600 mb-1">
          <span>Уровень маржи</span>
          <span className={account.marginLevel < 200 ? "text-red-400" : account.marginLevel < 500 ? "text-amber-400" : "text-slate-400"}>
            {fmt(account.marginLevel, 0)}%
          </span>
        </div>
        <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              account.marginLevel < 200 ? "bg-red-500" :
              account.marginLevel < 500 ? "bg-amber-500" :
              account.marginLevel < 1000 ? "bg-blue-500" : "bg-emerald-500"
            }`}
            style={{ width: `${Math.min(100, account.marginLevel / 40)}%` }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Custom Tooltip ─────────────────────────────────────────────────────────

function CustomEquityTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs shadow-xl">
      <div className="text-slate-400 mb-1.5">{label}</div>
      {payload.map((p: any) => p.value !== null && (
        <div key={p.dataKey} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-300">{p.name === "equity" ? "Эквити" : "Прогноз"}:</span>
          <span className="text-white font-mono font-bold">${fmt(p.value, 0)}</span>
        </div>
      ))}
    </div>
  );
}

function CustomPLTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  const val = payload[0]?.value;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 text-xs shadow-xl">
      <div className="text-slate-400 mb-1">{label}</div>
      <span className={`font-mono font-bold ${val >= 0 ? "text-emerald-400" : "text-red-400"}`}>
        {val >= 0 ? "+" : ""}${fmt(val, 0)}
      </span>
    </div>
  );
}

// ─── Main Dashboard ─────────────────────────────────────────────────────────

const equityCurve = generateEquityCurve();
const dailyPL = generateDailyPL();

export default function ForexDashboard() {
  const [accounts, setAccounts] = useState<Account[]>(ACCOUNTS_INITIAL);
  const [positions, setPositions] = useState<Position[]>(POSITIONS_INITIAL);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [filterRisk, setFilterRisk] = useState<string>("all");
  const [activeTab, setActiveTab] = useState<"positions" | "history" | "stats">("positions");
  const [aiPulse, setAiPulse] = useState(false);

  // Simulate real-time price updates
  const updatePrices = useCallback(() => {
    setAccounts(prev => prev.map(acc => {
      const plChange = (Math.random() - 0.45) * 120;
      const newDailyPL = acc.dailyPL + plChange;
      const newEquity = acc.equity + plChange;
      return {
        ...acc,
        dailyPL: newDailyPL,
        equity: newEquity,
        marginLevel: (newEquity / acc.margin) * 100,
      };
    }));
    setPositions(prev => prev.map(pos => ({
      ...pos,
      profit: pos.profit + (Math.random() - 0.45) * 15,
      currentPrice: pos.currentPrice * (1 + (Math.random() - 0.5) * 0.0001),
    })));
    setLastUpdate(new Date());
  }, []);

  useEffect(() => {
    const interval = setInterval(updatePrices, 2500);
    return () => clearInterval(interval);
  }, [updatePrices]);

  useEffect(() => {
    const pulse = setInterval(() => setAiPulse(p => !p), 1800);
    return () => clearInterval(pulse);
  }, []);

  // Computed portfolio stats
  const totalBalance = accounts.reduce((s, a) => s + a.balance, 0);
  const totalEquity = accounts.reduce((s, a) => s + a.equity, 0);
  const totalDailyPL = accounts.reduce((s, a) => s + a.dailyPL, 0);
  const totalOpenTrades = accounts.reduce((s, a) => s + a.openTrades, 0);
  const avgWinRate = accounts.reduce((s, a) => s + a.winRate, 0) / accounts.length;
  const maxDrawdown = Math.max(...accounts.map(a => a.drawdown));
  const totalOpenProfit = positions.reduce((s, p) => s + p.profit, 0);
  const criticalAccounts = accounts.filter(a => a.riskLevel === "critical" || a.riskLevel === "high").length;
  const dailyPLpct = (totalDailyPL / totalBalance) * 100;

  const filteredAccounts = filterRisk === "all"
    ? accounts
    : accounts.filter(a => a.riskLevel === filterRisk);

  const filteredPositions = selectedAccount
    ? positions.filter(p => p.accountId === selectedAccount)
    : positions;

  const criticalRecs = RECOMMENDATIONS.filter(r => r.priority === "critical" || r.priority === "high");
  const otherRecs = RECOMMENDATIONS.filter(r => r.priority === "medium" || r.priority === "low");

  const priorityStyle = (p: Recommendation["priority"]) => ({
    critical: "border-red-500/40 bg-red-500/5",
    high: "border-amber-500/40 bg-amber-500/5",
    medium: "border-blue-500/30 bg-blue-500/5",
    low: "border-slate-600/40 bg-slate-700/20",
  }[p]);

  const priorityLabel = (p: Recommendation["priority"]) => ({
    critical: "text-red-400 bg-red-500/15",
    high: "text-amber-400 bg-amber-500/15",
    medium: "text-blue-400 bg-blue-500/15",
    low: "text-slate-400 bg-slate-600/30",
  }[p]);

  const priorityText = { critical: "Критично", high: "Высокий", medium: "Средний", low: "Низкий" };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-[1600px] mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-white">ForexAI</span>
              <span className="text-slate-500 text-sm ml-1">Dashboard</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5 ml-4 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs font-medium">Live · MT5</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="hidden md:block">Обновлено: {lastUpdate.toLocaleTimeString("ru-RU")}</span>
            {criticalAccounts > 0 && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400">
                <Bell className="w-3.5 h-3.5" />
                <span>{criticalAccounts} предупреждения</span>
              </div>
            )}
            <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all ${
              aiPulse ? "bg-purple-500/15 border-purple-500/40 text-purple-400" : "bg-purple-500/10 border-purple-500/20 text-purple-400"
            }`}>
              <Brain className="w-3.5 h-3.5" />
              <span className="hidden md:inline text-xs">AI Анализ</span>
            </div>
            <button className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors text-slate-400">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-4 py-6 space-y-6">

        {/* ── KPI Row ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          <KpiCard
            label="Общий баланс"
            value={`$${fmt(totalBalance, 0)}`}
            icon={DollarSign}
            color="emerald"
          />
          <KpiCard
            label="Общее эквити"
            value={`$${fmt(totalEquity, 0)}`}
            change={(totalEquity - totalBalance) / totalBalance * 100}
            changeLabel="от баланса"
            icon={TrendingUp}
            color="blue"
          />
          <KpiCard
            label="P&L сегодня"
            value={`${totalDailyPL >= 0 ? "+" : ""}$${fmt(Math.abs(totalDailyPL), 0)}`}
            change={dailyPLpct}
            changeLabel="от депозита"
            icon={totalDailyPL >= 0 ? TrendingUp : TrendingDown}
            color={totalDailyPL >= 0 ? "emerald" : "red"}
          />
          <KpiCard
            label="Открытая прибыль"
            value={`${totalOpenProfit >= 0 ? "+" : ""}$${fmt(Math.abs(totalOpenProfit), 0)}`}
            icon={Activity}
            color={totalOpenProfit >= 0 ? "cyan" : "amber"}
          />
          <KpiCard
            label="Ср. Win Rate"
            value={`${fmt(avgWinRate, 1)}%`}
            icon={Award}
            color="purple"
          />
          <KpiCard
            label="Макс. просадка"
            value={`-${fmt(maxDrawdown, 1)}%`}
            icon={Shield}
            color={maxDrawdown > 10 ? "red" : maxDrawdown > 5 ? "amber" : "emerald"}
          />
        </div>

        {/* ── Secondary KPI ── */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
          {[
            { label: "Активных счетов", value: `${accounts.filter(a => a.connected).length}/10`, icon: Layers },
            { label: "Торгуют сейчас", value: `${accounts.filter(a => a.status === "trading").length}`, icon: Activity },
            { label: "Открытых позиций", value: `${totalOpenTrades}`, icon: Eye },
            { label: "Инструментов", value: `${new Set(positions.map(p => p.symbol)).size}`, icon: Globe },
            { label: "Критич. риски", value: `${accounts.filter(a => a.riskLevel === "critical").length}`, icon: AlertTriangle },
            { label: "AI рекомендаций", value: `${RECOMMENDATIONS.length}`, icon: Brain },
            { label: "Макс. PF", value: `${fmt(Math.max(...accounts.map(a => a.profitFactor)), 2)}`, icon: Target },
            { label: "Макс. Sharpe", value: `${fmt(Math.max(...accounts.map(a => a.sharpeRatio)), 2)}`, icon: Zap },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="bg-slate-800/30 border border-slate-700/30 rounded-lg p-3 text-center">
              <Icon className="w-3.5 h-3.5 text-slate-500 mx-auto mb-1.5" />
              <div className="text-white font-bold text-lg font-mono leading-none">{value}</div>
              <div className="text-slate-500 text-xs mt-1 leading-tight">{label}</div>
            </div>
          ))}
        </div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Equity Curve + Forecast */}
          <div className="lg:col-span-2 bg-slate-800/40 border border-slate-700/50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold">Кривая эквити · Прогноз AI</h3>
                <p className="text-slate-500 text-xs mt-0.5">45 дней история + 14 дней прогноз</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1.5 text-blue-400">
                  <div className="w-3 h-0.5 bg-blue-400 rounded" />
                  Факт
                </span>
                <span className="flex items-center gap-1.5 text-purple-400">
                  <div className="w-3 h-0.5 bg-purple-400 rounded border-dashed" style={{ borderTop: "2px dashed" }} />
                  AI Прогноз
                </span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={equityCurve} margin={{ top: 5, right: 10, bottom: 0, left: 10 }}>
                <defs>
                  <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradForecast" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 10 }} tickLine={false} axisLine={false} interval={7} />
                <YAxis tick={{ fill: "#64748b", fontSize: 10 }} tickLine={false} axisLine={false}
                  tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
                <Tooltip content={<CustomEquityTooltip />} />
                <ReferenceLine x="06.03" stroke="#334155" strokeDasharray="4 4" label={{ value: "Сегодня", fill: "#64748b", fontSize: 10 }} />
                <Area type="monotone" dataKey="equity" stroke="#3b82f6" strokeWidth={2} fill="url(#gradActual)" connectNulls={false} dot={false} name="equity" />
                <Area type="monotone" dataKey="forecast" stroke="#a855f7" strokeWidth={2} strokeDasharray="5 3" fill="url(#gradForecast)" connectNulls={false} dot={false} name="forecast" />
              </AreaChart>
            </ResponsiveContainer>

            {/* Forecast summary */}
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[
                { label: "+7 дней", value: "+$3,200", pct: "+1.7%", color: "text-purple-400" },
                { label: "+14 дней", value: "+$7,400", pct: "+3.9%", color: "text-purple-400" },
                { label: "Макс. риск", value: "-$4,800", pct: "-2.5%", color: "text-red-400" },
              ].map(item => (
                <div key={item.label} className="bg-slate-900/50 rounded-lg p-2.5 text-center">
                  <div className="text-slate-500 text-xs">{item.label}</div>
                  <div className={`font-mono font-bold text-sm ${item.color}`}>{item.value}</div>
                  <div className={`text-xs ${item.color}`}>{item.pct}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio Radar */}
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-white font-semibold">Анализ портфеля</h3>
              <span className="px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-400 text-xs">AI Score: 76/100</span>
            </div>
            <p className="text-slate-500 text-xs mb-3">Многомерная оценка стратегий</p>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={RADAR_DATA}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#64748b", fontSize: 10 }} />
                <Radar name="Portfolio" dataKey="A" stroke="#a855f7" fill="#a855f7" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-1">
              {RADAR_DATA.map(item => (
                <div key={item.metric} className="flex items-center gap-2">
                  <span className="text-slate-500 text-xs w-20 shrink-0">{item.metric}</span>
                  <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${item.A >= 80 ? "bg-emerald-500" : item.A >= 60 ? "bg-blue-500" : "bg-amber-500"}`}
                      style={{ width: `${item.A}%` }}
                    />
                  </div>
                  <span className="text-white text-xs font-mono w-8 text-right">{item.A}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Daily P&L Bar + Currency Exposure ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-1">Ежедневный P&L (30 дней)</h3>
            <p className="text-slate-500 text-xs mb-4">Суммарная прибыль/убыток по всем счетам</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={dailyPL} barSize={6} margin={{ top: 5, right: 5, bottom: 0, left: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 9 }} tickLine={false} axisLine={false} interval={4} />
                <YAxis tick={{ fill: "#64748b", fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `$${v >= 0 ? "" : ""}${(v / 1000).toFixed(1)}K`} />
                <Tooltip content={<CustomPLTooltip />} />
                <ReferenceLine y={0} stroke="#334155" />
                <Bar dataKey="pl" radius={[2, 2, 0, 0]}>
                  {dailyPL.map((entry, idx) => (
                    <Cell key={idx} fill={entry.pl >= 0 ? "#10b981" : "#ef4444"} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5">
            <h3 className="text-white font-semibold mb-1">Экспозиция по инструментам</h3>
            <p className="text-slate-500 text-xs mb-4">Чистая позиция в USD по каждому инструменту</p>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart
                data={CURRENCY_EXPOSURE}
                layout="vertical"
                margin={{ top: 0, right: 10, bottom: 0, left: 55 }}
                barSize={10}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#64748b", fontSize: 9 }} tickLine={false} axisLine={false}
                  tickFormatter={v => `$${(v / 1000).toFixed(0)}K`} />
                <YAxis type="category" dataKey="pair" tick={{ fill: "#94a3b8", fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "1px solid #334155", borderRadius: 8, fontSize: 12 }}
                  formatter={(v: number) => [`$${fmt(Math.abs(v), 0)}`, v >= 0 ? "Лонг нетто" : "Шорт нетто"]}
                />
                <ReferenceLine x={0} stroke="#334155" />
                <Bar dataKey="net" radius={[0, 3, 3, 0]}>
                  {CURRENCY_EXPOSURE.map((entry, idx) => (
                    <Cell key={idx} fill={entry.net >= 0 ? "#3b82f6" : "#f59e0b"} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── AI Recommendations ── */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${aiPulse ? "bg-purple-500/20" : "bg-purple-500/10"}`}>
                <Brain className={`w-4 h-4 ${aiPulse ? "text-purple-300" : "text-purple-400"}`} />
              </div>
              <div>
                <h3 className="text-white font-semibold">AI Рекомендации</h3>
                <p className="text-slate-500 text-xs">Автоматический анализ рисков и возможностей</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">{RECOMMENDATIONS.length} рекомендаций</span>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 hover:bg-purple-500/20 transition-colors">
                <RefreshCw className="w-3.5 h-3.5" />
                Обновить
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[...criticalRecs, ...otherRecs].map(rec => (
              <div key={rec.id} className={`border rounded-xl p-4 transition-all hover:brightness-110 ${priorityStyle(rec.priority)}`}>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <PriorityIcon priority={rec.priority} />
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityLabel(rec.priority)}`}>
                      {priorityText[rec.priority]}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-700/50 text-slate-400">
                      {{risk: "Риск", trade: "Трейд", strategy: "Стратегия", portfolio: "Портфель"}[rec.type]}
                    </span>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-xs text-slate-500">Уверенность AI</div>
                    <div className={`font-mono font-bold text-sm ${rec.confidence >= 85 ? "text-emerald-400" : rec.confidence >= 70 ? "text-blue-400" : "text-slate-400"}`}>
                      {rec.confidence}%
                    </div>
                  </div>
                </div>
                <h4 className="text-white text-sm font-semibold mb-1">{rec.title}</h4>
                <p className="text-slate-400 text-xs leading-relaxed mb-3">{rec.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-amber-400 font-medium">{rec.expectedGain}</span>
                  </div>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white text-xs hover:bg-white/10 transition-colors">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {rec.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Accounts Grid ── */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-semibold">MT5 Счета ({accounts.length})</h3>
              <p className="text-slate-500 text-xs mt-0.5">Мониторинг в реальном времени · Нажмите для фильтрации позиций</p>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-500" />
              {["all", "low", "medium", "high", "critical"].map(f => (
                <button
                  key={f}
                  onClick={() => setFilterRisk(f)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                    filterRisk === f
                      ? "bg-blue-500/20 border border-blue-500/40 text-blue-400"
                      : "bg-slate-800 border border-slate-700/50 text-slate-400 hover:text-white"
                  }`}
                >
                  {f === "all" ? "Все" : {low: "Низкий", medium: "Средний", high: "Высокий", critical: "Критич."}[f]}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
            {filteredAccounts.map(acc => (
              <AccountCard
                key={acc.id}
                account={acc}
                selected={selectedAccount === acc.id}
                onClick={() => setSelectedAccount(s => s === acc.id ? null : acc.id)}
              />
            ))}
          </div>
        </div>

        {/* ── Positions Table ── */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h3 className="text-white font-semibold">Открытые позиции</h3>
              {selectedAccount && (
                <span className="px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs">
                  Фильтр: #{accounts.find(a => a.id === selectedAccount)?.number}
                  <button onClick={() => setSelectedAccount(null)} className="ml-2 hover:text-white">×</button>
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500">{filteredPositions.length} позиций</span>
              <div className="flex items-center gap-2">
                {["positions", "history", "stats"].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`px-3 py-1 rounded-lg text-xs transition-colors ${
                      activeTab === tab
                        ? "bg-blue-500/20 text-blue-400"
                        : "text-slate-500 hover:text-white"
                    }`}
                  >
                    {tab === "positions" ? "Позиции" : tab === "history" ? "История" : "Статистика"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700/30">
                  {["Тикет", "Аккаунт", "Инструмент", "Тип", "Объём", "Цена входа", "Тек. цена", "SL", "TP", "Своп", "Прибыль", "Время", "Длит."].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left text-slate-500 text-xs font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/20">
                {filteredPositions.map(pos => {
                  const isProfit = pos.profit >= 0;
                  const isBuy = pos.type === "BUY";
                  return (
                    <tr key={pos.ticket} className="hover:bg-slate-700/20 transition-colors group">
                      <td className="px-4 py-2.5 text-slate-400 font-mono text-xs">{pos.ticket}</td>
                      <td className="px-4 py-2.5">
                        <span className="text-slate-300 text-xs font-mono">#{pos.accountNumber}</span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span className="text-white font-semibold">{pos.symbol}</span>
                      </td>
                      <td className="px-4 py-2.5">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${isBuy ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"}`}>
                          {pos.type}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-slate-300 font-mono text-xs">{pos.volume.toFixed(2)}</td>
                      <td className="px-4 py-2.5 text-slate-300 font-mono text-xs">{pos.openPrice.toFixed(5)}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-white font-semibold">{pos.currentPrice.toFixed(5)}</td>
                      <td className="px-4 py-2.5 text-red-400/70 font-mono text-xs">{pos.stopLoss.toFixed(5)}</td>
                      <td className="px-4 py-2.5 text-emerald-400/70 font-mono text-xs">{pos.takeProfit.toFixed(5)}</td>
                      <td className="px-4 py-2.5 font-mono text-xs text-slate-500">{pos.swap >= 0 ? "+" : ""}{pos.swap.toFixed(2)}</td>
                      <td className={`px-4 py-2.5 font-mono text-xs font-bold ${isProfit ? "text-emerald-400" : "text-red-400"}`}>
                        {isProfit ? "+" : ""}${fmt(pos.profit, 2)}
                      </td>
                      <td className="px-4 py-2.5 text-slate-500 text-xs">{pos.openTime}</td>
                      <td className="px-4 py-2.5 text-slate-500 text-xs">{pos.duration}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-700/50 bg-slate-900/30">
                  <td colSpan={10} className="px-4 py-2.5 text-slate-500 text-xs font-medium">
                    Итого: {filteredPositions.length} позиций
                  </td>
                  <td className={`px-4 py-2.5 font-mono font-bold text-sm ${totalOpenProfit >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                    {totalOpenProfit >= 0 ? "+" : ""}${fmt(filteredPositions.reduce((s, p) => s + p.profit, 0), 2)}
                  </td>
                  <td colSpan={2} />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* ── Account Stats Table ── */}
        <div className="bg-slate-800/40 border border-slate-700/50 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-700/50">
            <h3 className="text-white font-semibold">Детальная статистика счетов</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-700/30">
                  {["#", "Брокер / Счёт", "Стратегия", "Баланс", "Эквити", "P&L день", "Просадка", "Win Rate", "Profit Factor", "Sharpe", "Плечо", "Маржа %", "Риск"].map(h => (
                    <th key={h} className="px-4 py-2.5 text-left text-slate-500 text-xs font-medium whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/20">
                {accounts.map((acc, idx) => {
                  const plPos = acc.dailyPL >= 0;
                  return (
                    <tr key={acc.id} className="hover:bg-slate-700/20 transition-colors">
                      <td className="px-4 py-3 text-slate-500 text-xs">{idx + 1}</td>
                      <td className="px-4 py-3">
                        <div className="text-white text-xs font-semibold">{acc.broker}</div>
                        <div className="text-slate-500 text-xs font-mono">#{acc.number} · {acc.type}</div>
                      </td>
                      <td className="px-4 py-3 text-slate-300 text-xs">{acc.strategy}</td>
                      <td className="px-4 py-3 text-white font-mono text-xs font-semibold">
                        {fmtCurrency(acc.balance, acc.currency)}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-300">
                        {fmtCurrency(acc.equity, acc.currency)}
                      </td>
                      <td className={`px-4 py-3 font-mono text-xs font-bold ${plPos ? "text-emerald-400" : "text-red-400"}`}>
                        {plPos ? "+" : ""}{fmtCurrency(acc.dailyPL, acc.currency)}
                      </td>
                      <td className={`px-4 py-3 font-mono text-xs font-bold ${acc.drawdown > 10 ? "text-red-400" : acc.drawdown > 5 ? "text-amber-400" : "text-emerald-400"}`}>
                        -{fmt(acc.drawdown, 1)}%
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-300">{fmt(acc.winRate, 1)}%</td>
                      <td className={`px-4 py-3 font-mono text-xs font-bold ${acc.profitFactor >= 2 ? "text-emerald-400" : acc.profitFactor >= 1.5 ? "text-blue-400" : acc.profitFactor >= 1 ? "text-amber-400" : "text-red-400"}`}>
                        {fmt(acc.profitFactor, 2)}
                      </td>
                      <td className={`px-4 py-3 font-mono text-xs ${acc.sharpeRatio >= 1.5 ? "text-emerald-400" : acc.sharpeRatio >= 1 ? "text-blue-400" : acc.sharpeRatio >= 0 ? "text-amber-400" : "text-red-400"}`}>
                        {fmt(acc.sharpeRatio, 2)}
                      </td>
                      <td className="px-4 py-3 text-slate-400 text-xs">{acc.leverage}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${acc.marginLevel < 300 ? "bg-red-500" : acc.marginLevel < 800 ? "bg-amber-500" : "bg-emerald-500"}`}
                              style={{ width: `${Math.min(100, acc.marginLevel / 40)}%` }}
                            />
                          </div>
                          <span className="text-xs font-mono text-slate-400">{fmt(acc.marginLevel, 0)}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-3"><RiskBadge level={acc.riskLevel} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between py-4 border-t border-slate-800 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Brain className="w-3.5 h-3.5 text-purple-500" />
            <span>ForexAI Dashboard · Demo · Данные симулированы для демонстрации</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Авто-обновление каждые 2.5 сек</span>
          </div>
        </div>

      </div>
    </div>
  );
}
