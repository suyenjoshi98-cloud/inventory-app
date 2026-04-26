

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DashboardBottom from "../components/DashboardBottom";
import SalesChart from "../components/charts/SalesChart";
import CustomerChart from "../components/charts/CustomerChart";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalPurchase: 0,
    totalExpenses: 0,
    invoiceDue: 0,
    totalProfit: 0,
    totalReturns: 0,
  });

  useEffect(() => {
    const sales = JSON.parse(localStorage.getItem("sales")) || [];
    const totalSales = sales
      .filter((s) => s.status === "Completed")
      .reduce((sum, s) => sum + parseFloat(s.total || 0), 0);

    const invoiceDue = sales
      .filter((s) => s.status === "Pending")
      .reduce((sum, s) => sum + parseFloat(s.total || 0), 0);

    const totalReturns = sales
      .filter((s) => s.status === "Cancelled")
      .reduce((sum, s) => sum + parseFloat(s.total || 0), 0);

    const purchases = JSON.parse(localStorage.getItem("purchases")) || [];
    const totalPurchase = purchases
      .filter((p) => p.status === "Completed")
      .reduce((sum, p) => sum + parseFloat(p.total || 0), 0);

    const totalExpenses = purchases.reduce(
      (sum, p) => sum + parseFloat(p.total || 0),
      0,
    );

    const totalProfit = totalSales - totalExpenses;

    setStats({
      totalSales,
      totalPurchase,
      totalExpenses,
      invoiceDue,
      totalProfit,
      totalReturns,
    });
  }, []);

  const fmt = (n) =>
    n < 0
      ? `-NRP${Math.abs(n).toLocaleString()}`
      : `NRP${Number(n).toLocaleString()}`;

  const statCards = [
    {
      icon: "📋",
      label: "Total Sales",
      value: fmt(stats.totalSales),
      change: "From completed sales",
      bg: "bg-orange-50",
      iconBg: "bg-[#e8533a]",
    },
    {
      icon: "🔄",
      label: "Total Purchase",
      value: fmt(stats.totalPurchase),
      change: "From completed purchases",
      bg: "bg-green-50",
      iconBg: "bg-green-500",
    },
    {
      icon: "💵",
      label: "Total Expenses",
      value: fmt(stats.totalExpenses),
      change: "All purchase orders",
      bg: "bg-sky-50",
      iconBg: "bg-sky-400",
    },
    {
      icon: "📑",
      label: "Invoice Due",
      value: fmt(stats.invoiceDue),
      change: "From pending sales",
      bg: "bg-amber-50",
      iconBg: "bg-amber-400",
    },
  ];

  const metricCards = [
    {
      value: fmt(stats.totalProfit),
      label: "Total Profit",
      change: stats.totalProfit >= 0 ? "Positive" : "Negative",
      positive: stats.totalProfit >= 0,
      icon: "📋",
      path: "/sales",
    },
    {
      value: fmt(stats.totalReturns),
      label: "Total Payment Returns",
      change: "From cancelled sales",
      positive: false,
      icon: "💳",
      path: "/sales",
    },
    {
      value: fmt(stats.totalExpenses),
      label: "Total Expenses",
      change: "All purchases combined",
      positive: false,
      icon: "📸",
      path: "/purchase",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-dm overflow-hidden">
      <Sidebar isOpen={sidebarOpen} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto p-8">
          <div className="mb-7">
            <h1 className="text-3xl\\ font-bold text-gray-900 font-sora tracking-tight">
              Dashboard
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Live data from your inventory records
            </p>
          </div>

          {/* Stat Cards */}
          <div className="flex gap-4 mb-5 flex-wrap">
            {statCards.map((c) => (
              <StatCard key={c.label} {...c} />
            ))}
          </div>

          {/* Metric Cards */}
          <div className="flex gap-4 mb-5 flex-wrap">
            {metricCards.map((c) => (
              <MetricCard key={c.label} {...c} />
            ))}
          </div>

          {/* chart */}
          <div className="flex gap-5 flex-wrap mb-5">
            <SalesChart />
            <CustomerChart />
          </div>

          {/* Bottom */}
          <DashboardBottom />
        </main>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, change, bg, iconBg }) {
  return (
    <div
      className={`flex items-center gap-4 flex-1 rounded-2xl px-6 py-5 shadow-sm ${bg}`}
    >
      <div
        className={`flex items-center justify-center w-12 h-12 rounded-xl text-2xl shrink-0 ${iconBg}`}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-400 font-dm mb-0.5">{label}</p>
        <p className="text-2xl font-bold text-gray-900 font-sora tracking-tight">
          {value}
        </p>
        <p className="text-xs text-green-500 font-semibold mt-0.5">{change}</p>
      </div>
    </div>
  );
}

function MetricCard({ value, label, change, positive, icon, path }) {
  const navigate = useNavigate();

  return (
    <div className="flex-1 bg-white rounded-2xl px-7 py-6 shadow-sm border border-gray-100 flex flex-col gap-1">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-2xl font-bold text-gray-900 font-sora tracking-tight">
            {value}
          </p>
          <p className="text-sm text-gray-400 mt-0.5">{label}</p>
        </div>
        <span className="text-2xl opacity-70">{icon}</span>
      </div>
      <div className="flex justify-between items-center mt-6">
        <span
          className={`text-sm font-semibold ${positive ? "text-green-500" : "text-[#e8533a]"}`}
        >
          {change}
        </span>
        <span
          onClick={() => path && navigate(path)}
          className="text-sm text-[#e8533a] cursor-pointer border-b border-[#e8533a] hover:opacity-70 transition-opacity"
        >
          View
        </span>
      </div>
    </div>
  );
}
