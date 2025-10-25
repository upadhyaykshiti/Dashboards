

// "use client";
// import { useEffect, useRef } from "react";
// import gsap from "gsap";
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
//   LineChart,
//   Line,
//   AreaChart,
//   Area,
// } from "recharts";
// import DashboardCard from "@/components/DashboardCard";
// import { adminData } from "@/data/mockData";

// export default function AdminDashboard() {
//   const { stats, userActivity, roles, recentUsers, growth, feedbackTrend, regionData } = adminData;
//   const COLORS = ["#6366F1", "#8B5CF6", "#A78BFA", "#C4B5FD", "#EC4899", "#10B981"];

//   const bgRef = useRef(null);

//   // 🌈 Animated gradient background
//   useEffect(() => {
//     const el = bgRef.current;
//     gsap.to(el, {
//       background:
//         "linear-gradient(135deg, #3b82f6, #9333ea, #ec4899, #f97316)",
//       duration: 6,
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//     });
//   }, []);

//   return (
//     <div ref={bgRef} className="min-h-screen p-6 transition-all duration-500 rounded-xl">
//       <div className="p-6 space-y-8 shadow-lg bg-white/80 backdrop-blur-md rounded-2xl">
//         <h1 className="flex items-center gap-2 text-3xl font-bold">
//           Admin Dashboard
//         </h1>

//         {/* Stats Cards */}
//         <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//           {stats.map((stat) => (
//             <DashboardCard key={stat.title}>
//               <p className="flex items-center gap-2 text-gray-500">
//                 {stat.icon} {stat.title}
//               </p>
//               <p className="text-2xl font-bold text-indigo-700">
//                 {stat.value.toLocaleString()}
//               </p>
//             </DashboardCard>
//           ))}
//         </div>

//         {/* Charts Section 1 */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           <DashboardCard title="📊 User Roles Distribution">
//             <ResponsiveContainer width="100%" height={300}>
//               <PieChart>
//                 <Pie data={roles} dataKey="value" nameKey="name" outerRadius={100}>
//                   {roles.map((entry, i) => (
//                     <Cell key={i} fill={COLORS[i % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </DashboardCard>

//           <DashboardCard title="📈 User Activity (Last 5 Days)">
//             <ResponsiveContainer width="100%" height={300}>
//               <BarChart data={userActivity}>
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="users" fill="#4F46E5" radius={[6, 6, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </DashboardCard>
//         </div>

//         {/* Charts Section 2 */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
//           <DashboardCard title="🚀 Growth Over Time">
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={growth}>
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Line type="monotone" dataKey="growth" stroke="#16A34A" strokeWidth={2} />
//               </LineChart>
//             </ResponsiveContainer>
//           </DashboardCard>

//           <DashboardCard title="💬 Feedback Trend">
//             <ResponsiveContainer width="100%" height={250}>
//               <AreaChart data={feedbackTrend}>
//                 <defs>
//                   <linearGradient id="colorFb" x1="0" y1="0" x2="0" y2="1">
//                     <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8} />
//                     <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
//                   </linearGradient>
//                 </defs>
//                 <XAxis dataKey="week" />
//                 <YAxis />
//                 <Tooltip />
//                 <Area type="monotone" dataKey="feedback" stroke="#8B5CF6" fillOpacity={1} fill="url(#colorFb)" />
//               </AreaChart>
//             </ResponsiveContainer>
//           </DashboardCard>

//           <DashboardCard title="🧭 Users by Region">
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={regionData}>
//                 <XAxis dataKey="region" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="users" fill="#F97316" radius={[6, 6, 0, 0]} />
//               </BarChart>
//             </ResponsiveContainer>
//           </DashboardCard>
//         </div>

//         {/* Recent Users */}
//         <DashboardCard title="👥 Recent Users">
//           <table className="w-full text-sm text-left">
//             <thead>
//               <tr className="border-b">
//                 <th className="py-2">Name</th>
//                 <th>Email</th>
//                 <th>Role</th>
//               </tr>
//             </thead>
//             <tbody>
//               {recentUsers.map((u) => (
//                 <tr key={u.id} className="border-b hover:bg-indigo-50">
//                   <td className="py-2">{u.name}</td>
//                   <td>{u.email}</td>
//                   <td className="font-medium">{u.role}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </DashboardCard>
//       </div>
//     </div>
//   );
// }

"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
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
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";
import { adminData } from "@/data/mockData";
import DashboardCard from "@/components/DashboardCard";

export default function AdminDashboard() {
  const { stats, userActivity, roles, recentUsers, growth, feedbackTrend, regionData } = adminData;
  const COLORS = ["#6366F1", "#8B5CF6", "#A78BFA", "#C4B5FD"];
  const bgRef = useRef(null);

  // 🌈 Animated page background
  useEffect(() => {
    const el = bgRef.current;
    gsap.to(el, {
      background: "linear-gradient(135deg, #3b82f6, #9333ea, #ec4899, #f97316, #22c55e)",
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div ref={bgRef} className="min-h-screen p-8 transition-all duration-500 rounded-xl">
      <div className="p-8 space-y-10 border shadow-2xl bg-white/70 backdrop-blur-xl rounded-3xl border-white/40">
        <h1 className="flex items-center gap-2 text-3xl font-extrabold text-gray-900">
          Admin Dashboard
        </h1>

        {/* 👥 Stats Cards */}
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.title}
              className="p-5 border shadow-md rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-200/40"
            >
              <p className="text-3xl">{stat.icon}</p>
              <p className="mt-1 text-sm text-gray-500">{stat.title}</p>
              <p className="mt-1 text-2xl font-bold text-indigo-700">
                {stat.value.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* 📊 Main Charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <DashboardCard title="📈 User Roles Distribution">
            <div className="p-2 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-xl">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={roles} dataKey="value" nameKey="name" outerRadius={100}>
                    {roles.map((entry, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          <DashboardCard title="📊 User Activity (Last 5 Days)">
            <div className="p-2 bg-gradient-to-br from-blue-100 to-teal-100 rounded-xl">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={userActivity}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="users" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </div>

        {/* 🚀 Growth & 💬 Feedback */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <DashboardCard title="🚀 Growth Over Time">
            <div className="p-2 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={growth}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="growth" stroke="#22c55e" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>

          <DashboardCard title="💬 Feedback Trend">
            <div className="p-2 bg-gradient-to-br from-pink-100 to-rose-100 rounded-xl">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={feedbackTrend}>
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="feedback"
                    stroke="#ec4899"
                    fill="#f9a8d4"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </DashboardCard>
        </div>

        {/* 🗺️ Users by Region */}
        <DashboardCard title="🗺️ Users by Region">
          <div className="p-2 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionData} layout="vertical">
                <XAxis type="number" />
                <YAxis type="category" dataKey="region" />
                <Tooltip />
                <Bar dataKey="users" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>

        {/* 👥 Recent Users */}
        <DashboardCard title="👥 Recent Users">
          <div className="p-4 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-50 to-purple-50">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-indigo-200">
                  <th className="py-2">Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((u) => (
                  <tr key={u.id} className="border-b border-indigo-100 hover:bg-indigo-50/70">
                    <td className="py-2">{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
}
