import React, { useEffect, useState } from 'react';
import { getCustomerDirectory } from '../services/api';
import { motion } from 'framer-motion';

const CustomersTable = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCustomerDirectory().then(res => {
            setCustomers(res.data);
            setLoading(false);
        }).catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="text-center py-20 animate-pulse text-primary font-mono text-xl tracking-widest">LOADING SECURE WAREHOUSE...</div>;

    return (
        <div className="glass-panel p-6 rounded-2xl w-full shadow-2xl relative overflow-hidden">
            <div className="absolute top-[-50%] right-[-10%] w-[30vw] h-[30vw] rounded-full bg-secondary/10 blur-[120px] pointer-events-none"></div>
            <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Customer Intelligence Directory
            </h2>
            <div className="overflow-x-auto relative z-10">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-white/10 text-gray-400 uppercase text-sm tracking-wider">
                            <th className="py-4 px-4 font-semibold">User ID</th>
                            <th className="py-4 px-4 font-semibold">Segment</th>
                            <th className="py-4 px-4 font-semibold">Age Group</th>
                            <th className="py-4 px-4 font-semibold">LTV (Value)</th>
                            <th className="py-4 px-4 font-semibold">Subscription</th>
                            <th className="py-4 px-4 font-semibold">Engagement</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map((c, i) => (
                            <motion.tr 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.03, duration: 0.3 }}
                                key={c.id} 
                                className="border-b border-white/5 hover:bg-white/5 transition-colors group cursor-pointer"
                            >
                                <td className="py-4 px-4 font-mono text-primary group-hover:text-secondary transition-colors">{c.customer_id}</td>
                                <td className="py-4 px-4 font-medium text-white/90">{c.category}</td>
                                <td className="py-4 px-4">
                                    <span className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs tracking-wide">
                                        {c.age_group}
                                    </span>
                                </td>
                                <td className="py-4 px-4 text-green-400 font-semibold tracking-wide">${c.purchase_amount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
                                <td className="py-4 px-4">
                                    {c.subscription_status === 'Yes' 
                                        ? <span className="text-secondary/90 font-medium">Active</span> 
                                        : <span className="text-gray-500">None</span>
                                    }
                                </td>
                                <td className="py-4 px-4 flex items-center gap-1">
                                    <span className="text-yellow-400">★</span> 
                                    <span className="font-medium text-white/80">{c.rating.toFixed(1)}</span>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
                {customers.length === 0 && (
                    <div className="py-12 text-center text-gray-500 italic">No customers found. Upload data pipeline first.</div>
                )}
            </div>
        </div>
    );
};

export default CustomersTable;
