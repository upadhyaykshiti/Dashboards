// export const adminData = {
//   // stats: [
//   //   { title: 'Users', value: 12450 },
//   //   { title: 'Sessions', value: 3120 },
//   //   { title: 'Errors', value: 12 },
//   //   { title: 'Reports', value: 128 },
//   // ],
//   stats: [
//   { title: "Total Users", value: 4500, icon: "👥" },
//   { title: "New Signups", value: 230, icon: "🆕" },
//   { title: "Active Admins", value: 12, icon: "🧑‍💼" },
//   { title: "Reports", value: 54, icon: "📊" },
// ],

//   userActivity: [
//     { name: 'Mon', users: 400 },
//     { name: 'Tue', users: 800 },
//     { name: 'Wed', users: 700 },
//     { name: 'Thu', users: 900 },
//     { name: 'Fri', users: 650 },
//   ],
//   roles: [
//     { name: 'Admin', value: 10 },
//     { name: 'Editor', value: 30 },
//     { name: 'Viewer', value: 60 },
//   ],
//   recentUsers: [
//     { id:1, name: 'Ava Stone', email: 'ava@domain.com', role: 'Admin' },
//     { id:2, name: 'Liam Patel', email: 'liam@domain.com', role: 'Editor' },
//   ]
// };

export const adminData = {
  stats: [
    { title: "Total Users", value: 4523, icon: "👥" },
    { title: "Active Admins", value: 18, icon: "🧑" },
    { title: "New Signups", value: 312, icon: "🆕" },
    { title: "Reports Generated", value: 87, icon: "📊" },
  ],

  userActivity: [
    { name: "Mon", users: 120 },
    { name: "Tue", users: 150 },
    { name: "Wed", users: 180 },
    { name: "Thu", users: 140 },
    { name: "Fri", users: 200 },
  ],

  roles: [
    { name: "Admin", value: 10 },
    { name: "Editor", value: 25 },
    { name: "Viewer", value: 65 },
  ],

  recentUsers: [
    { id: 1, name: "Ava Johnson", email: "ava@example.com", role: "Editor" },
    { id: 2, name: "Noah Patel", email: "noah@example.com", role: "Viewer" },
    { id: 3, name: "Emma Chen", email: "emma@example.com", role: "Admin" },
    { id: 4, name: "Liam Garcia", email: "liam@example.com", role: "Viewer" },
  ],

  // 🚀 Line chart: Growth trend
  growth: [
    { month: "Jan", growth: 30 },
    { month: "Feb", growth: 45 },
    { month: "Mar", growth: 50 },
    { month: "Apr", growth: 60 },
    { month: "May", growth: 75 },
    { month: "Jun", growth: 90 },
    { month: "Jul", growth: 110 },
    { month: "Aug", growth: 130 },
    { month: "Sep", growth: 150 },
    { month: "Oct", growth: 170 },
  ],

  // 💬 Area chart: Feedback trend
  feedbackTrend: [
    { week: "Week 1", feedback: 40 },
    { week: "Week 2", feedback: 55 },
    { week: "Week 3", feedback: 65 },
    { week: "Week 4", feedback: 80 },
    { week: "Week 5", feedback: 95 },
  ],

  // 🧭 Bar chart: Users by region
  regionData: [
    { region: "North America", users: 1200 },
    { region: "Europe", users: 980 },
    { region: "Asia", users: 1450 },
    { region: "South America", users: 600 },
    { region: "Africa", users: 320 },
  ],
};

export const ecommerceData = {
  revenueData: [
    { month: 'Jan', revenue: 12000 },
    { month: 'Feb', revenue: 18000 },
    { month: 'Mar', revenue: 22000 },
    { month: 'Apr', revenue: 20000 },
    { month: 'May', revenue: 25000 },
  ],
  orderStatus: [
    { name: 'Completed', value: 60 },
    { name: 'Pending', value: 25 },
    { name: 'Cancelled', value: 15 },
  ],
  salesByCategory: [
    { name: 'Electronics', value: 4000 },
    { name: 'Apparel', value: 3000 },
    { name: 'Home', value: 2500 },
  ],
  topProducts: [
    { name: 'Headphones', sales: 920 },
    { name: 'Smart Watch', sales: 870 },
  ]
};

// export const financeData = {
//   netWorth: 125000,
//   income: 8200,
//   expenses: 5600,
//   spendingByCategory: [
//     { name: 'Housing', value: 1800 },
//     { name: 'Food', value: 950 },
//     { name: 'Transport', value: 640 },
//   ],
//   transactions: [
//     { id:1, desc: 'Freelance', amount: 1200, type: 'income' },
//     { id:2, desc: 'Grocery', amount: 150, type: 'expense' },
//   ]
// };

export const financeData = {
  netWorth: 54000,
  income: 8200,
  expenses: 6500,
  spendingByCategory: [
    { name: "Rent", value: 2200 },
    { name: "Groceries", value: 800 },
    { name: "Transport", value: 400 },
    { name: "Utilities", value: 350 },
    { name: "Entertainment", value: 300 },
  ],
  monthlyTrends: [
    { month: "May", income: 7500, expenses: 6000 },
    { month: "Jun", income: 8000, expenses: 6200 },
    { month: "Jul", income: 7800, expenses: 6400 },
    { month: "Aug", income: 8100, expenses: 6600 },
    { month: "Sep", income: 8500, expenses: 6700 },
    { month: "Oct", income: 8200, expenses: 6500 },
  ],
};


// export const fitnessData = {
//   steps: 7800,
//   stepsGoal: 10000,
//   calories: 520,
//   caloriesGoal: 800,
//   sleepHours: 7.5,
//   heartRate: 76,
//   weeklySteps: [
//     { day: 'Mon', steps: 7000 },
//     { day: 'Tue', steps: 8200 },
//     { day: 'Wed', steps: 9100 },
//     { day: 'Thu', steps: 6500 },
//     { day: 'Fri', steps: 8800 },
//     { day: 'Sat', steps: 10200 },
//     { day: 'Sun', steps: 9600 },
//   ],
//   achievements: ['5-Day Streak', '10K Steps Challenge']
// };

// export const projectData = {
//   tasks: [
//     { id:1, title: 'Design UI', status: 'todo', assignee: 'Ava' },
//     { id:2, title: 'API Integration', status: 'inprogress', assignee: 'Liam' },
//   ],
//   productivity: [
//     { day: 'Mon', value: 4 },
//     { day: 'Tue', value: 5 },
//     { day: 'Wed', value: 6 },
//   ]
// };

export const fitnessData = {
  steps: 8900,
  stepsGoal: 10000,
  calories: 2100,
  caloriesGoal: 2500,
  sleepHours: 7.2,
  heartRate: 72,
  weeklySteps: [
    { day: "Mon", steps: 8500 },
    { day: "Tue", steps: 9200 },
    { day: "Wed", steps: 7600 },
    { day: "Thu", steps: 10100 },
    { day: "Fri", steps: 9400 },
    { day: "Sat", steps: 12000 },
    { day: "Sun", steps: 9800 },
  ],
  activeMinutes: [
    { day: "Mon", minutes: 40 },
    { day: "Tue", minutes: 50 },
    { day: "Wed", minutes: 35 },
    { day: "Thu", minutes: 60 },
    { day: "Fri", minutes: 55 },
    { day: "Sat", minutes: 70 },
    { day: "Sun", minutes: 65 },
  ],
  caloriesBreakdown: [
    { activity: "Cardio", value: 700 },
    { activity: "Strength", value: 500 },
    { activity: "Yoga", value: 300 },
    { activity: "Walking", value: 400 },
  ],
  weeklyProgress: [
    { day: "Mon", steps: 8500, calories: 2000 },
    { day: "Tue", steps: 9200, calories: 2100 },
    { day: "Wed", steps: 7600, calories: 1900 },
    { day: "Thu", steps: 10100, calories: 2300 },
    { day: "Fri", steps: 9400, calories: 2200 },
    { day: "Sat", steps: 12000, calories: 2500 },
    { day: "Sun", steps: 9800, calories: 2100 },
  ],
  achievements: [
    "10K Steps in a Day",
    "7-Day Workout Streak",
    "500 Calories Burned in One Session",
    "8 Hours of Sleep 3 Nights in a Row",
  ],
};

export const projectData = {
  projectProgress: [
    { month: "Jan", progress: 40 },
    { month: "Feb", progress: 55 },
    { month: "Mar", progress: 68 },
    { month: "Apr", progress: 80 },
    { month: "May", progress: 92 },
  ],
  teamPerformance: [
    { week: "W1", efficiency: 75 },
    { week: "W2", efficiency: 80 },
    { week: "W3", efficiency: 85 },
    { week: "W4", efficiency: 90 },
  ],
  taskStatus: [
    { status: "To Do", count: 12 },
    { status: "In Progress", count: 8 },
    { status: "Review", count: 4 },
    { status: "Completed", count: 20 },
  ],
  workload: [
    { member: "Alice", tasks: 6 },
    { member: "Bob", tasks: 8 },
    { member: "Cathy", tasks: 5 },
    { member: "Dan", tasks: 7 },
  ],
  productivity: [
    { week: "W1", tasksCompleted: 15, bugsResolved: 8 },
    { week: "W2", tasksCompleted: 18, bugsResolved: 10 },
    { week: "W3", tasksCompleted: 20, bugsResolved: 12 },
    { week: "W4", tasksCompleted: 25, bugsResolved: 14 },
  ],
  budget: [
    { category: "Design", spent: 15000, budget: 20000 },
    { category: "Development", spent: 35000, budget: 40000 },
    { category: "QA", spent: 12000, budget: 15000 },
    { category: "Marketing", spent: 8000, budget: 10000 },
  ],
  deadlines: [
    { name: "UI Redesign", due: "Nov 5" },
    { name: "Backend API Update", due: "Nov 10" },
    { name: "Testing Sprint", due: "Nov 14" },
    { name: "Launch Campaign", due: "Nov 20" },
  ],
};
