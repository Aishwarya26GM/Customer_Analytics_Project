import React, { useEffect, useState } from 'react';
import { getInsights } from '../services/api';
import { Lightbulb, Info, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

const InsightsPanel = () => {
    const [insights, setInsights] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getInsights().then(res => {
            setInsights(res.data.insights || []);
        }).catch(console.error).finally(() => setLoading(false));
    }, []);

    return (
        <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
                <Lightbulb className="text-yellow-400" />
                Intelligent Synthesis
            </h3>
            
            <div className="space-y-4">
                {loading ? (
                    <div className="animate-pulse space-y-4">
                        {[1, 2, 3].map(i => <div key={i} className="h-20 bg-white/5 rounded-xl"></div>)}
                    </div>
                ) : insights.length === 0 ? (
                    <div className="text-center py-8 text-gray-400">
                        <Info className="mx-auto mb-2 opacity-50" size={32} />
                        No insights available yet. Upload data to begin.
                    </div>
                ) : (
                    insights.map((insight, idx) => {
                        let Icon = Info;
                        let color = "text-blue-400";
                        if(insight.toLowerCase().includes("increase") || insight.toLowerCase().includes("highest")) { Icon = TrendingUp; color = "text-green-400"; }
                        if(insight.toLowerCase().includes("decrease") || insight.toLowerCase().includes("lower")) { Icon = TrendingDown; color = "text-red-400"; }
                        
                        return (
                            <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.15 }}
                                key={idx} 
                                className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                            >
                                <div className={`p-2 rounded-lg bg-dark ${color} h-fit`}>
                                    <Icon size={20} />
                                </div>
                                <p className="text-gray-300 leading-relaxed text-sm">
                                    {insight}
                                </p>
                            </motion.div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default InsightsPanel;
