import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Users, Star, Activity } from 'lucide-react';
import { getDashboardMetrics } from '../services/api';

const KPIStats = () => {
  const [metrics, setMetrics] = useState({
    total_revenue: 0,
    total_customers: 0,
    average_rating: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardMetrics().then(res => {
      setMetrics(res.data);
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const kpis = [
    { title: 'Total Revenue', value: `$${metrics.total_revenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, icon: DollarSign, color: 'text-green-400', bg: 'bg-green-400/10' },
    { title: 'Total Customers', value: metrics.total_customers.toLocaleString(), icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { title: 'Avg Product Rating', value: `${metrics.average_rating} / 5.0`, icon: Star, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { title: 'Active Sessions', value: '1,248', icon: Activity, color: 'text-primary', bg: 'bg-primary/10' },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[1, 2, 3, 4].map(i => <div key={i} className="glass-panel h-32 rounded-2xl animate-pulse bg-white/5"></div>)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 mt-2">
      {kpis.map((kpi, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform"
        >
          <div className={`absolute top-0 right-0 w-32 h-32 transform translate-x-10 -translate-y-10 rounded-full blur-[50px] ${kpi.bg} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
              <p className="text-gray-400 text-sm font-medium mb-1">{kpi.title}</p>
              <h3 className="text-3xl font-bold text-white">{kpi.value}</h3>
            </div>
            <div className={`p-3 rounded-xl ${kpi.bg} ${kpi.color}`}>
              <kpi.icon size={24} />
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400 relative z-10">
            <span className="text-green-400 flex items-center gap-1">+12.5%</span> from last month
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default KPIStats;
