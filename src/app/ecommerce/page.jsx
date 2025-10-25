
// // "use client";
// // import { useEffect, useRef } from "react";
// // import gsap from "gsap";
// // import { ecommerceData } from "@/data/mockData";
// // import {
// //   BarChart,
// //   Bar,
// //   XAxis,
// //   YAxis,
// //   Tooltip,
// //   ResponsiveContainer,
// //   PieChart,
// //   Pie,
// //   Cell,
// // } from "recharts";
// // import DashboardCard from "@/components/DashboardCard";

// // export default function EcommerceDashboard() {
// //   const { revenueData, orderStatus, salesByCategory, topProducts } =
// //     ecommerceData;
// //   const COLORS = ["#22C55E", "#16A34A", "#86EFAC", "#4ADE80"];

// //   const bgRef = useRef(null);

// //   // 🌈 Animated gradient background
// //   useEffect(() => {
// //     const el = bgRef.current;
// //     gsap.to(el, {
// //       background:
// //         "linear-gradient(135deg, #4f46e5, #06b6d4, #22c55e, #f97316)",
// //       duration: 6,
// //       repeat: -1,
// //       yoyo: true,
// //       ease: "sine.inOut",
// //     });
// //   }, []);

// //   return (
// //     <div
// //       ref={bgRef}
// //       className="min-h-screen p-6 transition-all duration-500 rounded-xl"
// //     >
// //       <div className="p-6 space-y-6 shadow-lg bg-white/80 backdrop-blur-md rounded-2xl">
// //         <h1 className="text-2xl font-bold text-gray-800">
// //           E-Commerce Dashboard
// //         </h1>

// //         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
// //           <DashboardCard title="Monthly Revenue">
// //             <ResponsiveContainer width="100%" height={300}>
// //               <BarChart data={revenueData}>
// //                 <XAxis dataKey="month" />
// //                 <YAxis />
// //                 <Tooltip />
// //                 <Bar dataKey="revenue" fill="#22C55E" />
// //               </BarChart>
// //             </ResponsiveContainer>
// //           </DashboardCard>

// //           <DashboardCard title="Order Status">
// //             <ResponsiveContainer width="100%" height={300}>
// //               <PieChart>
// //                 <Pie
// //                   data={orderStatus}
// //                   dataKey="value"
// //                   nameKey="name"
// //                   outerRadius={100}
// //                 >
// //                   {orderStatus.map((entry, index) => (
// //                     <Cell key={index} fill={COLORS[index % COLORS.length]} />
// //                   ))}
// //                 </Pie>
// //                 <Tooltip />
// //               </PieChart>
// //             </ResponsiveContainer>
// //           </DashboardCard>
// //         </div>

// //         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
// //           <DashboardCard title="Sales by Category">
// //             <ResponsiveContainer width="100%" height={300}>
// //               <BarChart data={salesByCategory} layout="vertical">
// //                 <XAxis type="number" />
// //                 <YAxis dataKey="name" type="category" />
// //                 <Tooltip />
// //                 <Bar dataKey="value" fill="#4ADE80" />
// //               </BarChart>
// //             </ResponsiveContainer>
// //           </DashboardCard>

// //           <DashboardCard title="Top Selling Products">
// //             <ul className="space-y-2">
// //               {topProducts.map((p, i) => (
// //                 <li key={i} className="flex justify-between py-2 border-b">
// //                   <span>{p.name}</span>
// //                   <span className="font-semibold">{p.sales} sold</span>
// //                 </li>
// //               ))}
// //             </ul>
// //           </DashboardCard>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";
// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ecommerceData } from "@/data/mockData";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import DashboardCard from "@/components/DashboardCard";

// export default function EcommerceDashboard() {
//   const { revenueData, orderStatus, salesByCategory, topProducts } = ecommerceData;
//   const COLORS = ["#22C55E", "#16A34A", "#86EFAC", "#4ADE80"];
//   const bgRef = useRef(null);

//   // 🌈 Animated gradient background + fade animations
//   useEffect(() => {
//     const el = bgRef.current;

//     gsap.to(el, {
//       background:
//         "linear-gradient(135deg, #4f46e5, #06b6d4, #22c55e, #f97316)",
//       duration: 8,
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//     });

//     gsap.from(".fade-card", {
//       opacity: 0,
//       y: 30,
//       duration: 0.6,
//       stagger: 0.2,
//       ease: "power2.out",
//     });
//   }, []);

//   return (
//     <div
//       ref={bgRef}
//       className="min-h-screen p-6 transition-all duration-500 rounded-xl"
//     >
//       <div className="p-6 space-y-6 shadow-lg bg-white/80 backdrop-blur-md rounded-2xl">
//         <h1 className="flex items-center gap-2 text-3xl font-bold text-gray-800">
//           💰 E-Commerce Dashboard
//         </h1>

//         {/* 📊 Row 1 */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           <div className="p-4 shadow-lg fade-card bg-gradient-to-br from-green-100 via-emerald-50 to-white rounded-2xl">
//             <DashboardCard title="📈 Monthly Revenue">
//               <ResponsiveContainer width="100%" height={300}>
//                 <BarChart data={revenueData}>
//                   <XAxis dataKey="month" />
//                   <YAxis />
//                   <Tooltip />
//                   <Bar dataKey="revenue" fill="#22C55E" radius={[6, 6, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </DashboardCard>
//           </div>

//           <div className="p-4 shadow-lg fade-card bg-gradient-to-br from-teal-100 via-cyan-50 to-white rounded-2xl">
//             <DashboardCard title="📦 Order Status">
//               <ResponsiveContainer width="100%" height={300}>
//                 <PieChart>
//                   <Pie
//                     data={orderStatus}
//                     dataKey="value"
//                     nameKey="name"
//                     outerRadius={100}
//                   >
//                     {orderStatus.map((entry, index) => (
//                       <Cell
//                         key={index}
//                         fill={COLORS[index % COLORS.length]}
//                       />
//                     ))}
//                   </Pie>
//                   <Tooltip />
//                 </PieChart>
//               </ResponsiveContainer>
//             </DashboardCard>
//           </div>
//         </div>

//         {/* 📉 Row 2 */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           <div className="p-4 shadow-lg fade-card bg-gradient-to-br from-lime-100 via-green-50 to-white rounded-2xl">
//             <DashboardCard title="🏷️ Sales by Category">
//               <ResponsiveContainer width="100%" height={300}>
//                 <BarChart data={salesByCategory} layout="vertical">
//                   <XAxis type="number" />
//                   <YAxis dataKey="name" type="category" />
//                   <Tooltip />
//                   <Bar dataKey="value" fill="#4ADE80" radius={[6, 6, 0, 0]} />
//                 </BarChart>
//               </ResponsiveContainer>
//             </DashboardCard>
//           </div>

//           <div className="p-4 shadow-lg fade-card bg-gradient-to-br from-amber-100 via-orange-50 to-white rounded-2xl">
//             <DashboardCard title="🔥 Top Selling Products">
//               <ul className="divide-y">
//                 {topProducts.map((p, i) => (
//                   <li key={i} className="flex justify-between py-2">
//                     <span>{p.name}</span>
//                     <span className="font-semibold text-gray-800">
//                       {p.sales} sold
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </DashboardCard>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ecommerceData } from "@/data/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
} from "recharts";
import DashboardCard from "@/components/DashboardCard";

export default function EcommerceDashboard() {
  const { revenueData, orderStatus, salesByCategory, topProducts } = ecommerceData;
  const COLORS = ["#22C55E", "#16A34A", "#86EFAC", "#4ADE80"];
  const bgRef = useRef(null);

  // 🌈 Animated gradient background
  useEffect(() => {
    const el = bgRef.current;
    gsap.to(el, {
      background: "linear-gradient(135deg, #4f46e5, #06b6d4, #22c55e, #f97316)",
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div ref={bgRef} className="min-h-screen p-8 transition-all duration-500 rounded-xl">
      <div className="p-8 space-y-8 border shadow-2xl bg-white/80 backdrop-blur-md rounded-3xl border-white/40">
        <h1 className="flex items-center gap-3 text-3xl font-extrabold text-gray-800">
          E-Commerce Dashboard
        </h1>

        {/* ====== ROW 1 ====== */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Monthly Revenue */}
          <div className="p-4 shadow-lg bg-gradient-to-br from-green-50 via-emerald-100 to-white rounded-3xl">
            <DashboardCard title="📈 Monthly Revenue">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" tick={{ fill: "#374151" }} />
                  <YAxis tick={{ fill: "#374151" }} />
                  <Tooltip cursor={{ fill: "rgba(34,197,94,0.1)" }} />
                  <Bar dataKey="revenue" fill="url(#revenueGradient)" radius={[6, 6, 0, 0]} />
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity={1} />
                      <stop offset="100%" stopColor="#86EFAC" stopOpacity={0.7} />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </DashboardCard>
          </div>

          {/* Order Status */}
          <div className="p-4 shadow-lg bg-gradient-to-br from-cyan-50 via-teal-100 to-white rounded-3xl">
            <DashboardCard title="📦 Order Status">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={orderStatus}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                  >
                    {orderStatus.map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </DashboardCard>
          </div>
        </div>

        {/* ====== ROW 2 ====== */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Sales by Category */}
          <div className="p-4 shadow-lg bg-gradient-to-br from-lime-50 via-green-100 to-white rounded-3xl">
            <DashboardCard title="🏷️ Sales by Category">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesByCategory} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis type="number" tick={{ fill: "#374151" }} />
                  <YAxis dataKey="name" type="category" tick={{ fill: "#374151" }} />
                  <Tooltip cursor={{ fill: "rgba(74,222,128,0.1)" }} />
                  <Bar dataKey="value" fill="url(#categoryGradient)" radius={[6, 6, 0, 0]} />
                  <defs>
                    <linearGradient id="categoryGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#4ADE80" />
                      <stop offset="100%" stopColor="#16A34A" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </DashboardCard>
          </div>

          {/* Top Selling Products */}
          <div className="p-4 shadow-lg bg-gradient-to-br from-amber-50 via-orange-100 to-white rounded-3xl">
            <DashboardCard title="🔥 Top Selling Products">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={topProducts}
                  layout="vertical"
                  margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis type="number" tick={{ fill: "#374151" }} />
                  <YAxis dataKey="name" type="category" tick={{ fill: "#374151" }} />
                  <Tooltip cursor={{ fill: "rgba(251,146,60,0.1)" }} />
                  <defs>
                    <linearGradient id="productGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FB923C" />
                      <stop offset="100%" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                  <Bar dataKey="sales" fill="url(#productGradient)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </DashboardCard>
          </div>
        </div>
      </div>
    </div>
  );
}
