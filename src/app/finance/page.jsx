
// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
//   Legend,
//   Cell,
// } from "recharts";
// import gsap from "gsap";
// import DashboardCard from "@/components/DashboardCard";
// import { financeData } from "@/data/mockData";

// const COLORS = ["#4f46e5", "#818cf8", "#a5b4fc", "#6366f1", "#3730a3"];

// export default function FinanceDashboard() {
//   const bgRef = useRef();
//   const [animatedValues, setAnimatedValues] = useState({
//     netWorth: 0,
//     income: 0,
//     expenses: 0,
//   });

//   const { netWorth, income, expenses, spendingByCategory, monthlyTrends } =
//     financeData;

//   // 🌈 Animated gradient background
//   useEffect(() => {
//     gsap.to(bgRef.current, {
//       background:
//         "linear-gradient(135deg, #2563eb, #06b6d4, #10b981, #facc15, #ef4444)",
//       duration: 12,
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//     });
//   }, []);

//   // 💫 Animated number counters
//   useEffect(() => {
//     const duration = 1.8;
//     const ease = "power2.out";

//     gsap.to(animatedValues, {
//       netWorth,
//       income,
//       expenses,
//       duration,
//       ease,
//       onUpdate: () => {
//         setAnimatedValues({
//           netWorth: Math.floor(animatedValues.netWorth),
//           income: Math.floor(animatedValues.income),
//           expenses: Math.floor(animatedValues.expenses),
//         });
//       },
//     });
//   }, []);

//   return (
//     <div
//       ref={bgRef}
//       className="min-h-screen p-8 transition-all duration-700 bg-gradient-to-br from-indigo-600 via-teal-500 to-amber-400"
//     >
//       <div className="p-8 space-y-10 border shadow-2xl bg-white/80 backdrop-blur-lg rounded-3xl border-white/40">
//         <h1 className="flex items-center gap-3 text-4xl font-extrabold tracking-tight text-gray-900">
//           Finance Dashboard
          
//         </h1>

//         {/* 💰 Stats Section */}
//         <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
//           <DashboardCard title="🏦 Net Worth">
//             <p className="text-4xl font-bold text-gray-900 drop-shadow-sm">
//               ${animatedValues.netWorth.toLocaleString()}
//             </p>
//           </DashboardCard>

//           <DashboardCard title="💸 Monthly Income">
//             <p className="text-3xl font-bold text-green-600">
//               +${animatedValues.income.toLocaleString()}
//             </p>
//           </DashboardCard>

//           <DashboardCard title="💳 Monthly Expenses">
//             <p className="text-3xl font-bold text-red-500">
//               -${animatedValues.expenses.toLocaleString()}
//             </p>
//           </DashboardCard>
//         </div>

//         {/* 📊 Charts Section */}
//         <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
//           {/* 🛍️ Spending by Category */}
//           <DashboardCard title="🛍️ Spending by Category">
//             <div className="p-4 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-50 rounded-xl">
//               <ResponsiveContainer width="100%" height={320}>
//                 <BarChart data={spendingByCategory} layout="vertical">
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//                   <XAxis type="number" />
//                   <YAxis type="category" dataKey="name" width={100} />
//                   <Tooltip />
//                   <Bar dataKey="value" radius={[0, 12, 12, 0]}>
//                     {spendingByCategory.map((_, i) => (
//                       <Cell key={i} fill={COLORS[i % COLORS.length]} />
//                     ))}
//                   </Bar>
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </DashboardCard>

//           {/* 📈 Income vs Expenses Trend */}
//           <DashboardCard title="📈 Income vs Expenses (Last 6 Months)">
//             <div className="p-4 bg-gradient-to-br from-green-50 via-yellow-50 to-red-50 rounded-xl">
//               <ResponsiveContainer width="100%" height={320}>
//                 <BarChart data={monthlyTrends}>
//                   <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
//                   <XAxis dataKey="month" />
//                   <YAxis />
//                   <Tooltip />
//                   <Legend />
//                   <defs>
//                     <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
//                       <stop offset="100%" stopColor="#34d399" stopOpacity={0.7} />
//                     </linearGradient>
//                     <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="0%" stopColor="#ef4444" stopOpacity={0.9} />
//                       <stop offset="100%" stopColor="#f87171" stopOpacity={0.7} />
//                     </linearGradient>
//                   </defs>
//                   <Bar dataKey="income" fill="url(#incomeGradient)" name="Income" radius={[8, 8, 0, 0]} />
//                   <Bar dataKey="expenses" fill="url(#expenseGradient)" name="Expenses" radius={[8, 8, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </DashboardCard>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  Cell,
} from "recharts";
import gsap from "gsap";
import DashboardCard from "@/components/DashboardCard";
import { financeData } from "@/data/mockData";

const COLORS = ["#4f46e5", "#818cf8", "#a5b4fc", "#6366f1", "#3730a3"];

export default function FinanceDashboard() {
  const bgRef = useRef();
  const [animatedValues, setAnimatedValues] = useState({
    netWorth: 0,
    income: 0,
    expenses: 0,
  });

  const { netWorth, income, expenses, spendingByCategory, monthlyTrends } =
    financeData;

  // 🌈 Dynamic gradient background animation
  useEffect(() => {
    const colors = [
      "linear-gradient(135deg, #2563eb, #06b6d4, #10b981)",
      "linear-gradient(135deg, #9333ea, #f59e0b, #ef4444)",
      "linear-gradient(135deg, #14b8a6, #6366f1, #ec4899)",
    ];
    let i = 0;
    const cycle = () => {
      gsap.to(bgRef.current, {
        background: colors[i],
        duration: 6,
        ease: "sine.inOut",
        onComplete: () => {
          i = (i + 1) % colors.length;
          cycle();
        },
      });
    };
    cycle();
  }, []);

  // 💫 Smooth animated number counters
  useEffect(() => {
    const obj = { n: 0, i: 0, e: 0 };
    gsap.to(obj, {
      n: netWorth,
      i: income,
      e: expenses,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        setAnimatedValues({
          netWorth: Math.floor(obj.n),
          income: Math.floor(obj.i),
          expenses: Math.floor(obj.e),
        });
      },
    });
  }, [netWorth, income, expenses]);

  // 🔥 Gentle floating animation for cards
  useEffect(() => {
    gsap.to(".float-card", {
      y: -6,
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
      stagger: 0.2,
    });
  }, []);

  return (
    <div
      ref={bgRef}
      className="min-h-screen p-8 transition-all duration-700 bg-gradient-to-br from-indigo-600 via-teal-500 to-amber-400"
    >
      <div className="p-8 space-y-10 border shadow-2xl bg-white/70 backdrop-blur-xl rounded-3xl border-white/40">
        <h1 className="flex items-center gap-3 text-4xl font-extrabold tracking-tight text-gray-900">
          Finance Dashboard
        </h1>

        {/* 💰 Stats Section */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <DashboardCard title="🏦 Net Worth" className="float-card">
            <p className="text-4xl font-bold text-gray-900 drop-shadow-sm">
              ${animatedValues.netWorth.toLocaleString()}
            </p>
          </DashboardCard>

          <DashboardCard title="💸 Monthly Income" className="float-card">
            <p className="text-3xl font-bold text-green-600">
              +${animatedValues.income.toLocaleString()}
            </p>
          </DashboardCard>

          <DashboardCard title="💳 Monthly Expenses" className="float-card">
            <p className="text-3xl font-bold text-red-500">
              -${animatedValues.expenses.toLocaleString()}
            </p>
          </DashboardCard>
        </div>

        {/* 📊 Charts Section */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* 🛍️ Spending by Category */}
          <DashboardCard title="🛍️ Spending by Category">
            <div className="p-4 shadow-inner rounded-xl bg-gradient-to-br from-indigo-200 via-purple-100 to-pink-100">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={spendingByCategory} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="name" width={100} />
                  <Tooltip />
                  <Bar dataKey="value" radius={[0, 12, 12, 0]}>
                    {spendingByCategory.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          {/* 📈 Income vs Expenses Trend */}
          <DashboardCard title="📈 Income vs Expenses (Last 6 Months)">
            <div className="p-4 shadow-inner rounded-xl bg-gradient-to-br from-green-100 via-yellow-100 to-red-100">
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={monthlyTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#d1d5db" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#34d399" stopOpacity={0.7} />
                    </linearGradient>
                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity={0.9} />
                      <stop offset="100%" stopColor="#f87171" stopOpacity={0.7} />
                    </linearGradient>
                  </defs>
                  <Bar
                    dataKey="income"
                    fill="url(#incomeGradient)"
                    name="Income"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar
                    dataKey="expenses"
                    fill="url(#expenseGradient)"
                    name="Expenses"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  );
}
