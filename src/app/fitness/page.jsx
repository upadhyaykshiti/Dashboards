

// "use client";
// import React, { useEffect, useRef } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   LineChart,
//   Line,
//   CartesianGrid,
//   Legend,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import gsap from "gsap";
// import DashboardCard from "@/components/DashboardCard";
// import { fitnessData } from "@/data/mockData";

// const COLORS = ["#3b82f6", "#22d3ee", "#9333ea", "#f43f5e", "#10b981"];

// export default function FitnessDashboard() {
//   const bgRef = useRef();
//   useEffect(() => {
//     gsap.to(bgRef.current, {
//       background: "linear-gradient(135deg, #22d3ee, #3b82f6, #9333ea, #ec4899)",
//       duration: 6,
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//     });
//   }, []);

//   const {
//     steps,
//     stepsGoal,
//     calories,
//     caloriesGoal,
//     sleepHours,
//     heartRate,
//     weeklySteps,
//     achievements,
//     activeMinutes,
//     caloriesBreakdown,
//     weeklyProgress,
//   } = fitnessData;

//   const Ring = ({ value, goal, label }) => {
//     const percent = Math.min(100, Math.round((value / goal) * 100));
//     return (
//       <DashboardCard title={label}>
//         <div className="flex flex-col items-center justify-center">
//           <div className="relative w-20 h-20">
//             <svg viewBox="0 0 36 36" className="w-full h-full">
//               <path
//                 className="text-gray-200"
//                 stroke="currentColor"
//                 strokeWidth="3"
//                 fill="none"
//                 d="M18 2.0845
//                    a 15.9155 15.9155 0 0 1 0 31.831
//                    a 15.9155 15.9155 0 0 1 0 -31.831"
//               />
//               <path
//                 className="text-blue-600"
//                 stroke="currentColor"
//                 strokeWidth="3"
//                 strokeDasharray={`${percent}, 100`}
//                 fill="none"
//                 d="M18 2.0845
//                    a 15.9155 15.9155 0 0 1 0 31.831
//                    a 15.9155 15.9155 0 0 1 0 -31.831"
//               />
//             </svg>
//             <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">
//               {percent}%
//             </span>
//           </div>
//         </div>
//       </DashboardCard>
//     );
//   };

//   return (
//     <div
//       ref={bgRef}
//             className="min-h-screen p-6 transition-all duration-500 rounded-xl"

//       // className="min-h-screen p-8 transition-all duration-500 bg-gradient-to-br from-cyan-400 via-blue-500 to-pink-500"
//     >
//       {/* <div className="absolute inset-0 bg-white/70 backdrop-blur-md"></div> */}
//       <div className="p-6 space-y-6 shadow-lg bg-white/80 backdrop-blur-md rounded-2xl">

//       <div className="relative z-10 space-y-8">
//         <h1 className="text-3xl font-bold text-gray-800">Fitness Dashboard</h1>

//         {/* Summary Rings */}
//         <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
//           <Ring value={steps} goal={stepsGoal} label="Steps" />
//           <Ring value={calories} goal={caloriesGoal} label="Calories" />
//           <DashboardCard title="Sleep Hours">
//             <p className="text-2xl font-bold text-blue-600">{sleepHours}h</p>
//           </DashboardCard>
//           <DashboardCard title="Heart Rate">
//             <p className="text-2xl font-bold text-red-600">{heartRate} bpm</p>
//           </DashboardCard>
//         </div>

//         {/* Main Charts */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           {/* Weekly Steps */}
//           <DashboardCard title="Weekly Steps">
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={weeklySteps}>
//                 <XAxis dataKey="day" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="steps" fill="#10b981" />
//               </BarChart>
//             </ResponsiveContainer>
//           </DashboardCard>

//           {/* Active Minutes */}
//           <DashboardCard title="Active Minutes per Day">
//             <ResponsiveContainer width="100%" height={250}>
//               <BarChart data={activeMinutes}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="day" />
//                 <YAxis />
//                 <Tooltip />
//                 <Bar dataKey="minutes" fill="#3b82f6" />
//               </BarChart>
//             </ResponsiveContainer>
//           </DashboardCard>
//         </div>

//         {/* Lower Charts */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
//           {/* Calories Breakdown */}
//           <DashboardCard title="Calories Burned Breakdown">
//             <ResponsiveContainer width="100%" height={250}>
//               <PieChart>
//                 <Pie
//                   data={caloriesBreakdown}
//                   dataKey="value"
//                   nameKey="activity"
//                   outerRadius={80}
//                   label
//                 >
//                   {caloriesBreakdown.map((entry, index) => (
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

//           {/* Weekly Progress Line */}
//           <DashboardCard title="Weekly Progress (Steps vs Calories)">
//             <ResponsiveContainer width="100%" height={250}>
//               <LineChart data={weeklyProgress}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="day" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 <Line type="monotone" dataKey="steps" stroke="#10b981" />
//                 <Line type="monotone" dataKey="calories" stroke="#ef4444" />
//               </LineChart>
//             </ResponsiveContainer>
//           </DashboardCard>
//         </div>

//         {/* Achievements */}
//         <DashboardCard title="Achievements">
//           <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             {achievements.map((a, i) => (
//               <li
//                 key={i}
//                 className="flex items-center gap-2 text-sm font-medium text-gray-700"
//               >
//                 ✅ {a}
//               </li>
//             ))}
//           </ul>
//         </DashboardCard>
//       </div>
//     </div>
//   </div>
//   );
// }

"use client";
import React, { useEffect, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import gsap from "gsap";
import DashboardCard from "@/components/DashboardCard";
import { fitnessData } from "@/data/mockData";

const COLORS = ["#3b82f6", "#22d3ee", "#9333ea", "#f43f5e", "#10b981"];

export default function FitnessDashboard() {
  const bgRef = useRef();

  useEffect(() => {
    gsap.to(bgRef.current, {
      background:
        "linear-gradient(135deg, #3b82f6, #22d3ee, #9333ea, #f43f5e, #10b981)",
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const {
    steps,
    stepsGoal,
    calories,
    caloriesGoal,
    sleepHours,
    heartRate,
    weeklySteps,
    achievements,
    activeMinutes,
    caloriesBreakdown,
    weeklyProgress,
  } = fitnessData;

  const Ring = ({ value, goal, label, color }) => {
    const percent = Math.min(100, Math.round((value / goal) * 100));
    return (
      <DashboardCard title={label}>
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-24 h-24">
            <svg viewBox="0 0 36 36" className="w-full h-full">
              <path
                className="text-gray-300"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                d="M18 2.0845
                   a 15.9155 15.9155 0 0 1 0 31.831
                   a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                stroke={color}
                strokeWidth="3.2"
                strokeDasharray={`${percent}, 100`}
                fill="none"
                d="M18 2.0845
                   a 15.9155 15.9155 0 0 1 0 31.831
                   a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-base font-semibold text-gray-800">
              {percent}%
            </span>
          </div>
        </div>
      </DashboardCard>
    );
  };

  return (
    <div
      ref={bgRef}
      className="min-h-screen p-8 transition-all duration-500 bg-gradient-to-br from-cyan-400 via-blue-500 to-pink-500"
    >
      <div className="relative p-8 space-y-8 border shadow-2xl bg-white/40 backdrop-blur-2xl rounded-3xl border-white/30">
        <div className="relative z-10 space-y-8">
          {/* <h1 className="mb-4 text-4xl font-extrabold text-center text-gray-800 drop-shadow-md">
            Fitness Performance Dashboard
          </h1> */}
          <h1 className="flex items-center gap-3 text-4xl font-extrabold tracking-tight text-gray-900">
            Fitness Performance Dashboard          {/* <span className="text-lg font-medium text-gray-500">
            (Live Analytics)
          </span> */}
        </h1>

          {/* Summary Rings */}
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <Ring value={steps} goal={stepsGoal} label="Steps" color="#3b82f6" />
            <Ring value={calories} goal={caloriesGoal} label="Calories" color="#ef4444" />
            <DashboardCard title="Sleep Hours">
              <p className="text-3xl font-bold text-purple-600">{sleepHours}h</p>
            </DashboardCard>
            <DashboardCard title="Heart Rate">
              <p className="text-3xl font-bold text-pink-600">{heartRate} bpm</p>
            </DashboardCard>
          </div>

          {/* Main Charts */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <DashboardCard title="Weekly Steps">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklySteps}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="steps"
                    fill="#10b981"
                    radius={[10, 10, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </DashboardCard>

            <DashboardCard title="Active Minutes per Day">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={activeMinutes}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="minutes"
                    fill="#3b82f6"
                    radius={[10, 10, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </DashboardCard>
          </div>

          {/* Lower Charts */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <DashboardCard title="Calories Burned Breakdown">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={caloriesBreakdown}
                    dataKey="value"
                    nameKey="activity"
                    outerRadius={90}
                    label
                  >
                    {caloriesBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </DashboardCard>

            <DashboardCard title="Weekly Progress (Steps vs Calories)">
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={weeklyProgress}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="steps" stroke="#10b981" strokeWidth={3} />
                  <Line type="monotone" dataKey="calories" stroke="#ef4444" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </DashboardCard>
          </div>

          {/* Achievements */}
          <DashboardCard title="Achievements">
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {achievements.map((a, i) => (
                <li
                  key={i}
                  className="flex items-center gap-2 p-2 text-base font-semibold text-gray-700 shadow-sm bg-white/60 rounded-xl"
                >
                  ✅ {a}
                </li>
              ))}
            </ul>
          </DashboardCard>
        </div>
      </div>
    </div>
  );
}
