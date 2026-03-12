import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HeartIcon,
  StarIcon,
  TrophyIcon,
  UserGroupIcon,
  CalendarIcon,
  ChatBubbleLeftIcon,
  PaperAirplaneIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';

const AppreciationComponent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  // Sample appreciations data
  const [appreciations, setAppreciations] = useState([
    {
      id: 1,
      from: 'Collector Office',
      fromAvatar: 'CO',
      to: 'Tehsildar Office',
      toAvatar: 'TO',
      message: 'Outstanding work in completing the land survey project ahead of schedule. Your dedication and efficiency are truly commendable. The entire department appreciates your hard work.',
      date: '2024-03-11',
      likes: 45,
      comments: 12,
      badge: 'Excellence Award',
      liked: false
    },
    {
      id: 2,
      from: 'SDO Office',
      fromAvatar: 'SO',
      to: 'Gram Sevak - Sunita Gaikwad',
      toAvatar: 'SG',
      message: 'Exceptional effort in organizing the Gram Sabha meeting and ensuring maximum participation from villagers. Your community engagement skills are remarkable.',
      date: '2024-03-10',
      likes: 32,
      comments: 8,
      badge: 'Community Service',
      liked: true
    },
    {
      id: 3,
      from: 'Additional Collector',
      fromAvatar: 'AC',
      to: 'Talathi - Vikas Pawar',
      toAvatar: 'VP',
      message: 'Quick resolution of the land dispute case in Circle 1. Your prompt action and fair judgment have been appreciated by all parties involved.',
      date: '2024-03-09',
      likes: 28,
      comments: 5,
      badge: 'Quick Resolution',
      liked: false
    },
    {
      id: 4,
      from: 'BDO Office',
      fromAvatar: 'BO',
      to: 'Gram Sevak - Village A',
      toAvatar: 'GS',
      message: 'Excellent work on the water conservation project. Your initiative has helped improve groundwater levels in the area.',
      date: '2024-03-08',
      likes: 56,
      comments: 15,
      badge: 'Innovation Award',
      liked: true
    },
    {
      id: 5,
      from: 'Tehsildar Office',
      fromAvatar: 'TO',
      to: 'Revenue Department',
      toAvatar: 'RD',
      message: 'Team effort in completing the digital land record digitization. Your collaboration and teamwork are exemplary.',
      date: '2024-03-07',
      likes: 41,
      comments: 9,
      badge: 'Team Excellence',
      liked: false
    },
  ]);

  // Statistics
  const stats = [
    { label: 'Total Appreciations', value: appreciations.length, icon: HeartIcon, color: 'bg-red-50', textColor: 'text-red-600' },
    { label: 'This Month', value: '12', icon: StarIcon, color: 'bg-yellow-50', textColor: 'text-yellow-600' },
    { label: 'Departments', value: '8', icon: UserGroupIcon, color: 'bg-blue-50', textColor: 'text-blue-600' },
    { label: 'Top Performer', value: 'Gram Sevak', icon: TrophyIcon, color: 'bg-purple-50', textColor: 'text-purple-600' },
  ];

  // Badge colors
  const getBadgeColor = (badge) => {
    const colors = {
      'Excellence Award': 'bg-purple-100 text-purple-800 border-purple-200',
      'Community Service': 'bg-green-100 text-green-800 border-green-200',
      'Quick Resolution': 'bg-blue-100 text-blue-800 border-blue-200',
      'Innovation Award': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Team Excellence': 'bg-indigo-100 text-indigo-800 border-indigo-200'
    };
    return colors[badge] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  // Filter appreciations
  const filteredAppreciations = appreciations.filter(apt => {
    const matchesSearch = apt.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         apt.to.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         (filter === 'liked' && apt.liked) ||
                         (filter === 'mine' && apt.from === 'Collector Office');
    return matchesSearch && matchesFilter;
  });

  // Handle like
  const handleLike = (id) => {
    setAppreciations(appreciations.map(apt => 
      apt.id === id 
        ? { ...apt, liked: !apt.liked, likes: apt.liked ? apt.likes - 1 : apt.likes + 1 }
        : apt
    ));
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              Appreciation Wall
            </h1>
            <p className="text-gray-600 mt-2 flex items-center gap-2">
              <span className="w-1 h-1 bg-red-600 rounded-full"></span>
              Celebrate and recognize outstanding contributions
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 font-medium"
          >
            <SparklesIcon className="h-5 w-5" />
            Send Appreciation
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} p-4 rounded-2xl`}>
                <stat.icon className={`h-8 w-8 ${stat.textColor}`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl shadow-sm p-4 mb-6 border border-gray-100"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search appreciations by message or recipient..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
            >
              <option value="all">All Appreciations</option>
              <option value="liked">Most Liked</option>
              <option value="mine">From Me</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Appreciations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredAppreciations.map((apt, index) => (
          <motion.div
            key={apt.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-r from-red-500 to-pink-500 flex items-center justify-center text-white font-semibold text-lg">
                    {apt.fromAvatar}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">From</p>
                    <p className="font-semibold text-gray-900">{apt.from}</p>
                  </div>
                </div>
                <HeartIconSolid 
                  className={`h-6 w-6 cursor-pointer transition-colors ${
                    apt.liked ? 'text-red-500' : 'text-gray-300 hover:text-red-400'
                  }`}
                  onClick={() => handleLike(apt.id)}
                />
              </div>

              {/* To */}
              <div className="flex items-center gap-3 mb-4 pl-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-gray-500 to-gray-600 flex items-center justify-center text-white font-semibold text-sm">
                  {apt.toAvatar}
                </div>
                <div>
                  <p className="text-sm text-gray-500">To</p>
                  <p className="font-medium text-gray-900">{apt.to}</p>
                </div>
              </div>

              {/* Message */}
              <div className="mb-4">
                <p className="text-gray-700 leading-relaxed">{apt.message}</p>
              </div>

              {/* Badge and Date */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getBadgeColor(apt.badge)}`}>
                  {apt.badge}
                </span>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <CalendarIcon className="h-4 w-4" />
                  <span>{apt.date}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <HeartIcon className="h-4 w-4" />
                    <span>{apt.likes}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-gray-600">
                    <ChatBubbleLeftIcon className="h-4 w-4" />
                    <span>{apt.comments}</span>
                  </div>
                </div>
                <button className="text-sm font-medium text-red-600 hover:text-red-700 flex items-center gap-1">
                  View Details
                  <span>→</span>
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Send Appreciation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <AppreciationModal onClose={() => setIsModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

// Appreciation Modal Component
const AppreciationModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    to: '',
    message: '',
    badge: 'Excellence Award'
  });

  const users = [
    { id: 1, name: 'Tehsildar Office', avatar: 'TO' },
    { id: 2, name: 'SDO Office', avatar: 'SO' },
    { id: 3, name: 'Gram Sevak - Sunita Gaikwad', avatar: 'SG' },
    { id: 4, name: 'Talathi - Vikas Pawar', avatar: 'VP' },
    { id: 5, name: 'BDO Office', avatar: 'BO' },
    { id: 6, name: 'Revenue Department', avatar: 'RD' },
  ];

  const badges = [
    'Excellence Award',
    'Community Service',
    'Quick Resolution',
    'Innovation Award',
    'Team Excellence'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle appreciation submission
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
            Send Appreciation
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <XMarkIcon className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* To */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Appreciate <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.to}
                onChange={(e) => setFormData({...formData, to: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              >
                <option value="">Select recipient...</option>
                {users.map(user => (
                  <option key={user.id} value={user.name}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Badge */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Appreciation Badge
              </label>
              <select
                value={formData.badge}
                onChange={(e) => setFormData({...formData, badge: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
              >
                {badges.map(badge => (
                  <option key={badge} value={badge}>{badge}</option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Appreciation Message <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows="5"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 transition-all resize-none"
                placeholder="Write your appreciation message..."
              />
              <p className="text-xs text-gray-500 mt-1">
                Maximum 500 characters
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium flex items-center justify-center gap-2"
              >
                <PaperAirplaneIcon className="h-5 w-5" />
                Send Appreciation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AppreciationComponent;