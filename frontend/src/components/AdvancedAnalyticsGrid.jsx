import React, { useEffect, useState } from 'react';
import { getHighSpendingDiscountUsers, getTopRatedProducts, getShippingImpact, getCategoryBestsellers } from '../services/api';
import { motion } from 'framer-motion';
import { Zap, Star, Truck, Award } from 'lucide-react';

const AdvancedCard = ({ title, icon: Icon, delay, children }) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}
        className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-primary/50 transition-colors"
    >
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors"></div>
        <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-primary group-hover:scale-110 transition-transform">
                <Icon size={24} />
            </div>
            <h3 className="text-lg font-semibold text-white/90">{title}</h3>
        </div>
        <div className="relative z-10">
            {children}
        </div>
    </motion.div>
);

const AdvancedAnalyticsGrid = () => {
    const [data, setData] = useState({ discountUsers: [], topRated: [], shipping: {}, bestsellers: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            getHighSpendingDiscountUsers(), getTopRatedProducts(), getShippingImpact(), getCategoryBestsellers()
        ]).then(([dUsers, rated, ship, best]) => {
            setData({ discountUsers: dUsers.data, topRated: rated.data, shipping: ship.data, bestsellers: best.data });
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="text-center py-20 animate-pulse text-secondary font-mono tracking-widest text-xl">INITIALIZING NEURAL NETS...</div>;

    const { shipping } = data;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            <AdvancedCard title="Category Bestsellers" icon={Award} delay={0.1}>
                <div className="space-y-4">
                    {data.bestsellers.slice(0, 4).map((item, i) => (
                        <div key={i} className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                            <span className="font-medium text-white/80">{item.category}</span>
                            <span className="text-secondary font-semibold">${item.purchase_amount?.toLocaleString()} Peak</span>
                        </div>
                    ))}
                    {data.bestsellers.length === 0 && <span className="text-gray-500 italic">No data</span>}
                </div>
            </AdvancedCard>

            <AdvancedCard title="High-Value Bargain Hunters" icon={Zap} delay={0.2}>
                <p className="text-sm text-gray-400 mb-4">Customers who spend heavily but rely exclusively on discounts.</p>
                <div className="space-y-3 font-mono text-sm">
                    {data.discountUsers.slice(0, 5).map((u, i) => (
                        <div key={i} className="flex justify-between text-white/70 border-b border-white/5 pb-2">
                            <span>ID: {u.customer_id}</span>
                            <span className="text-green-400">${u.purchase_amount.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                        </div>
                    ))}
                    {data.discountUsers.length === 0 && <span className="text-gray-500 italic">No patterns detected</span>}
                </div>
            </AdvancedCard>

            <AdvancedCard title="Top Rated Segments" icon={Star} delay={0.3}>
                <div className="space-y-4">
                    {data.topRated.slice(0, 4).map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-primary/10 to-transparent border-l-2 border-primary">
                            <span className="font-medium">{item.category}</span>
                            <div className="flex items-center gap-2">
                                <span className="text-yellow-400 text-sm">★</span>
                                <span className="font-bold text-white tracking-wider">{item.avg_rating.toFixed(2)}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </AdvancedCard>

            <AdvancedCard title="Logistics Impact" icon={Truck} delay={0.4}>
                <div className="grid grid-cols-2 gap-4">
                    {shipping.map((stats, i) => (
                        <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 text-center flex flex-col items-center justify-center group-hover:bg-white/10 transition-colors">
                            <span className="text-xs uppercase tracking-widest text-gray-400 mb-2">{stats.shipping_type}</span>
                            <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                                {stats.count} Orders
                            </span>
                            <span className="text-xs text-secondary mt-1">${Number(stats.avg_purchase || 0).toLocaleString(undefined, {maximumFractionDigits:0})} avg</span>
                        </div>
                    ))}
                    {shipping.length === 0 && <span className="text-gray-500 italic col-span-2">No data</span>}
                </div>
            </AdvancedCard>
        </div>
    );
};

export default AdvancedAnalyticsGrid;
