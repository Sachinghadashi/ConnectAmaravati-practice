import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChartBarIcon,
  ClipboardDocumentListIcon,
  UserGroupIcon,
  BellAlertIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
} from '@heroicons/react/24/outline';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts';

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  // Sample data
  const stats = [
    { name: 'Total Tasks', value: '156', icon: ClipboardDocumentListIcon, change: '+12%', color: 'bg-blue-500' },
    { name: 'Completed', value: '98', icon: CheckCircleIcon, change: '+8%', color: 'bg-green-500' },
    { name: 'In Progress', value: '42', icon: ArrowPathIcon, change: '-3%', color: 'bg-yellow-500' },
    { name: 'Overdue', value: '16', icon: ExclamationTriangleIcon, change: '+5%', color: 'bg-red-500' },
  ];

  const taskDistribution = [
    { name: 'Completed', value: 98, color: '#10b981' },
    { name: 'In Progress', value: 42, color: '#f59e0b' },
    { name: 'Pending', value: 28, color: '#6b7280' },
    { name: 'Overdue', value: 16, color: '#ef4444' },
  ];

  const weeklyTasks = [
    { day: 'Mon', tasks: 12, completed: 8 },
    { day: 'Tue', tasks: 15, completed: 12 },
    { day: 'Wed', tasks: 18, completed: 14 },
    { day: 'Thu', tasks: 14, completed: 11 },
    { day: 'Fri', tasks: 20, completed: 16 },
    { day: 'Sat', tasks: 10, completed: 7 },
    { day: 'Sun', tasks: 5, completed: 4 },
  ];

  const recentActivities = [
    { id: 1, user: 'Collector Office', action: 'New task assigned', target: 'Land Survey', time: '5 min ago', priority: 'High' },
    { id: 2, user: 'Tehsildar', action: 'Task completed', target: 'Revenue Collection', time: '15 min ago', priority: 'Normal' },
    { id: 3, user: 'SDO', action: 'Task overdue', target: 'Infrastructure Report', time: '1 hour ago', priority: 'Urgent' },
    { id: 4, user: 'BDO', action: 'New appreciation', target: 'Gram Sevak', time: '2 hours ago', priority: 'Normal' },
  ];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, Collector Office - Amravati</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900 mt-2">{stat.value}</p>
                <p className="text-xs text-green-600 mt-2">{stat.change} from last month</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Task Trend Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Weekly Task Overview</h2>
            <select 
              className="text-sm border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyTasks}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Bar dataKey="tasks" name="Total Tasks" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Task Distribution Pie Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Task Distribution</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taskDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {taskDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Recent Activities */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activities</h2>
          <button className="text-sm text-blue-600 hover:text-blue-800">View All</button>
        </div>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-4">
                <div className={`w-2 h-2 rounded-full ${
                  activity.priority === 'High' ? 'bg-yellow-500' :
                  activity.priority === 'Urgent' ? 'bg-red-500' : 'bg-green-500'
                }`} />
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                  <p className="text-sm text-gray-600">
                    {activity.action}: <span className="font-medium">{activity.target}</span>
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-xs text-gray-500">{activity.time}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activity.priority === 'High' ? 'bg-yellow-100 text-yellow-800' :
                  activity.priority === 'Urgent' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                }`}>
                  {activity.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;