

// "use client";
// import React, { useEffect, useRef } from "react";
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   PieChart,
//   Pie,
//   Cell,
//   CartesianGrid,
//   Legend,
// } from "recharts";
// import gsap from "gsap";
// import DashboardCard from "@/components/DashboardCard";
// import { projectData } from "@/data/mockData";

// const COLORS = ["#6366f1", "#06b6d4", "#16a34a", "#facc15", "#f97316", "#ef4444"];

// export default function ProjectDashboard() {
//   const bgRef = useRef();

//   useEffect(() => {
//     gsap.to(bgRef.current, {
//       background: "linear-gradient(135deg, #6366f1, #06b6d4, #16a34a, #facc15)",
//       duration: 6,
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//     });
//   }, []);

//   return (
//     <div
//       ref={bgRef}
//       className="min-h-screen p-6 transition-all duration-500 rounded-xl"

//       // className="relative min-h-screen p-8 bg-gradient-to-br from-indigo-500 via-teal-400 to-green-400"
//     >
//       {/* <div className="absolute inset-0 bg-white/70 backdrop-blur-md"></div> */}
//       <div className="p-6 space-y-6 shadow-lg bg-white/80 backdrop-blur-md rounded-2xl">

//       <div className="relative z-10 space-y-8">
//         <h1 className="text-3xl font-bold">Project Management Dashboard</h1>

//         {/* === Top Charts === */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           <DashboardCard title="Project Progress">
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={projectData.projectProgress}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="month" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Line
//                   type="monotone"
//                   dataKey="progress"
//                   stroke="#16a34a"
//                   strokeWidth={2}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </DashboardCard>

//           <DashboardCard title="Team Performance (Efficiency %)">
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={projectData.teamPerformance}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="week" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Line
//                   type="monotone"
//                   dataKey="efficiency"
//                   stroke="#f97316"
//                   strokeWidth={2}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </DashboardCard>
//         </div>

//         {/* === Middle Section === */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           {/* Task Completion Chart */}
//           <DashboardCard title="Task Completion Status">
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={projectData.taskStatus}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="status" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="count" fill="#6366f1" />
//               </BarChart>
//             </ResponsiveContainer>
//           </DashboardCard>

//           {/* Workload Pie Chart */}
//           <DashboardCard title="Team Workload Distribution">
//             <ResponsiveContainer width="100%" height={250}>
//               <PieChart>
//                 <Pie
//                   data={projectData.workload}
//                   dataKey="tasks"
//                   nameKey="member"
//                   outerRadius={90}
//                   label
//                 >
//                   {projectData.workload.map((entry, index) => (
//                     <Cell
//                       key={`cell-${index}`}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//               </PieChart>
//             </ResponsiveContainer>
//           </DashboardCard>
//         </div>

//         {/* === Lower Section === */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           {/* Productivity Over Time */}
//           <DashboardCard title="Team Productivity Over Time">
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={projectData.productivity}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="week" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Line
//                   type="monotone"
//                   dataKey="tasksCompleted"
//                   stroke="#16a34a"
//                   strokeWidth={2}
//                 />
//                 <Line
//                   type="monotone"
//                   dataKey="bugsResolved"
//                   stroke="#06b6d4"
//                   strokeWidth={2}
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </DashboardCard>

//           {/* Budget Utilization */}
//           <DashboardCard title="Project Budget Utilization">
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={projectData.budget}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="category" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Bar dataKey="spent" fill="#f59e0b" name="Spent" />
//                 <Bar dataKey="budget" fill="#10b981" name="Budget" />
//               </BarChart>
//             </ResponsiveContainer>
//           </DashboardCard>
//         </div>

//         {/* === Deadlines List === */}
//         <DashboardCard title="Upcoming Deadlines">
//           <ul className="space-y-2">
//             {projectData.deadlines.map((task, i) => (
//               <li
//                 key={i}
//                 className="flex justify-between py-2 text-sm border-b"
//               >
//                 <span>{task.name}</span>
//                 <span className="font-medium text-gray-600">{task.due}</span>
//               </li>
//             ))}
//           </ul>
//         </DashboardCard>
//       </div>
//     </div>
//     </div>
//   );
// }
"use client";
import React, { useEffect, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  Legend,
} from "recharts";
import gsap from "gsap";
import DashboardCard from "@/components/DashboardCard";
import { projectData } from "@/data/mockData";

const COLORS = ["#6366f1", "#06b6d4", "#16a34a", "#facc15", "#f97316", "#ef4444"];

export default function ProjectDashboard() {
  const bgRef = useRef();

  useEffect(() => {
    gsap.to(bgRef.current, {
      background:
        "linear-gradient(135deg, #6366f1, #06b6d4, #16a34a, #facc15, #f97316)",
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <div
      ref={bgRef}
      className="min-h-screen p-8 transition-all duration-700 bg-gradient-to-br from-indigo-500 via-cyan-400 to-lime-400"
    >
      {/* Glass container */}
      <div className="p-8 space-y-10 border shadow-2xl bg-white/40 backdrop-blur-2xl rounded-3xl border-white/30">
        {/* <h1 className="text-4xl font-extrabold text-center text-gray-800 drop-shadow-lg">
          📊 Project Management Dashboard
        </h1> */}
        <h1 className="flex items-center gap-3 text-4xl font-extrabold tracking-tight text-gray-900">
            Project Management Dashboard          {/* <span className="text-lg font-medium text-gray-500">
            (Live Analytics)
          </span> */}
        </h1>
        {/* <p className="mb-8 -mt-4 font-medium text-center text-gray-600">
          Real-time insights into progress, performance & productivity
        </p> */}

        {/* === Top Charts === */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <DashboardCard title="📈 Project Progress Over Months">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={projectData.projectProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="progress"
                  stroke="#16a34a"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#16a34a" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </DashboardCard>

          <DashboardCard title="⚙️ Team Performance (Efficiency %)">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={projectData.teamPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="efficiency"
                  stroke="#f97316"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#f97316" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </DashboardCard>
        </div>

        {/* === Middle Section === */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Task Completion Chart */}
          <DashboardCard title="✅ Task Completion Status">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={projectData.taskStatus}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="status" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="count"
                  fill="#6366f1"
                  radius={[10, 10, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </DashboardCard>

          {/* Workload Pie Chart */}
          <DashboardCard title="👥 Team Workload Distribution">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={projectData.workload}
                  dataKey="tasks"
                  nameKey="member"
                  outerRadius={90}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {projectData.workload.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </DashboardCard>
        </div>

        {/* === Lower Section === */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Productivity Over Time */}
          <DashboardCard title="📊 Team Productivity Over Time">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={projectData.productivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="tasksCompleted"
                  stroke="#16a34a"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#16a34a" }}
                />
                <Line
                  type="monotone"
                  dataKey="bugsResolved"
                  stroke="#06b6d4"
                  strokeWidth={3}
                  dot={{ r: 5, fill: "#06b6d4" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </DashboardCard>

          {/* Budget Utilization */}
          <DashboardCard title="💰 Project Budget Utilization">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={projectData.budget}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="spent"
                  fill="#f59e0b"
                  name="Spent"
                  radius={[10, 10, 0, 0]}
                  barSize={35}
                />
                <Bar
                  dataKey="budget"
                  fill="#10b981"
                  name="Budget"
                  radius={[10, 10, 0, 0]}
                  barSize={35}
                />
              </BarChart>
            </ResponsiveContainer>
          </DashboardCard>
        </div>

        {/* === Deadlines === */}
        <DashboardCard title="📅 Upcoming Deadlines">
          <ul className="divide-y divide-gray-300/40">
            {projectData.deadlines.map((task, i) => (
              <li
                key={i}
                className="flex items-center justify-between px-2 py-3 transition rounded-lg hover:bg-white/60"
              >
                <span className="font-medium text-gray-800">{task.name}</span>
                <span className="font-semibold text-gray-600">
                  {task.due}
                </span>
              </li>
            ))}
          </ul>
        </DashboardCard>
      </div>
    </div>
  );
}
