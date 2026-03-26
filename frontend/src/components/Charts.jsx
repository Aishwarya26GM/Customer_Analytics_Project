import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { getRevenueByCategory, getRevenueByAgeGroup, getSubscriptionAnalysis } from '../services/api';
import { motion } from 'framer-motion';

const COLORS = ['#6366f1', '#ec4899', '#8b5cf6', '#10b981', '#f59e0b', '#3b82f6'];

const Charts = () => {
  const [categoryData, setCategoryData] = useState([]);
  const [ageGroupData, setAgeGroupData] = useState([]);
  const [subData, setSubData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getRevenueByCategory(),
      getRevenueByAgeGroup(),
      getSubscriptionAnalysis()
    ]).then(([resCat, resAge, resSub]) => {
      setCategoryData(resCat.data);
      setAgeGroupData(resAge.data);
      setSubData(resSub.data.map(d => ({ name: d.subscription_status === 'Yes' ? 'Subscribed' : 'Not Subscribed', value: d.count })));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-64 animate-pulse bg-white/5 rounded-2xl glass-panel text-center flex items-center justify-center">Loading Data...</div>;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-dark/90 border border-white/10 p-3 rounded-xl shadow-xl backdrop-blur-md">
          <p className="text-white font-medium">{label}</p>
          <p className="text-primary font-bold">
            {typeof payload[0].value === 'number' && payload[0].value > 1000 ? `$${payload[0].value.toLocaleString()}` : payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 mt-2">
      {/* Revenue by Category - Bar Chart */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel p-6 rounded-2xl">
        <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
          Revenue by Category
        </h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="category" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} />
              <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
              <RechartsTooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
              <Bar dataKey="revenue" fill="url(#colorRevenue)" radius={[6, 6, 0, 0]} barSize={40} />
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Subscription Ratio - Pie Chart */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="glass-panel p-6 rounded-2xl flex flex-col items-center">
        <h3 className="text-xl font-bold mb-2 text-white self-start w-full">Subscriptions Overview</h3>
        <div className="h-80 w-full flex-1 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={subData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {subData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center text for Donut */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
             <span className="text-3xl font-bold text-white">
                {subData.length ? Math.round((subData[0]?.value / (subData[0]?.value + subData[1]?.value)) * 100) || 0 : 0}%
             </span>
             <span className="text-xs text-gray-400">Subscribed</span>
          </div>
        </div>
      </motion.div>

      {/* Revenue by Age Group - Area Chart */}
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="glass-panel p-6 rounded-2xl md:col-span-2">
        <h3 className="text-xl font-bold mb-6 text-white">Revenue by Age Group</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ageGroupData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAge" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="age_group" stroke="rgba(255,255,255,0.5)" axisLine={false} tickLine={false} />
              <YAxis stroke="rgba(255,255,255,0.5)" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
              <RechartsTooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#ec4899" strokeWidth={3} fillOpacity={1} fill="url(#colorAge)" activeDot={{ r: 8, fill: '#ec4899', stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default Charts;
