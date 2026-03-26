import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ThreeScene from '../components/ThreeScene';
import { ArrowRight, BarChart2, Zap, Shield } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-dark overflow-hidden relative selection:bg-primary/30">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={<div className="w-full h-full bg-dark" />}>
          <ThreeScene />
        </Suspense>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-24">
        <nav className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-50">
          <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary flex items-center gap-2">
            <BarChart2 className="text-primary" />
            NexusAnalytics
          </div>
          <button 
            onClick={() => navigate('/login')}
            className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors backdrop-blur-md"
          >
            Sign In
          </button>
        </nav>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl pt-20"
        >
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8">
            Next-Gen <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-500 to-secondary">
              Customer Intelligence
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
            Transform raw behavioral data into actionable, intelligent insights. 
            Upload your CSV, process in seconds, and unlock the hidden patterns of your customers.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/login')}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary font-semibold text-lg flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_30px_rgba(99,102,241,0.3)]"
            >
              Get Started <ArrowRight size={20} />
            </button>
            <button className="px-8 py-4 rounded-full glass-panel font-semibold text-lg hover:bg-white/5 transition-colors">
              View Demo
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mt-32"
        >
          <div className="glass-panel p-8 rounded-2xl">
            <Zap className="text-primary w-10 h-10 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Automated Processing</h3>
            <p className="text-gray-400 text-sm">Upload raw data and let our engine clean, process, and structure it automatically.</p>
          </div>
          <div className="glass-panel p-8 rounded-2xl border-primary/20 bg-primary/5">
            <BarChart2 className="text-secondary w-10 h-10 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Dynamic Dashboards</h3>
            <p className="text-gray-400 text-sm">Interactive visualizations powered by complex SQL aggregations in real-time.</p>
          </div>
          <div className="glass-panel p-8 rounded-2xl">
            <Shield className="text-purple-400 w-10 h-10 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Rule-Based Insights</h3>
            <p className="text-gray-400 text-sm">Actionable business intelligence generated directly from your structured data.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
