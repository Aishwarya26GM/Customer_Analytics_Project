import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import FileUpload from '../components/FileUpload';
import KPIStats from '../components/KPIStats';
import Charts from '../components/Charts';
import InsightsPanel from '../components/InsightsPanel';
import CustomersTable from '../components/CustomersTable';
import AdvancedAnalyticsGrid from '../components/AdvancedAnalyticsGrid';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold">Platform Overview</h1>
            <p className="text-gray-400 mb-8">Welcome to your analytics command center.</p>
            
            <KPIStats />
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                    <Charts />
                </div>
                <div className="xl:col-span-1">
                    <InsightsPanel />
                </div>
            </div>
          </div>
        );
      case 'upload':
        return (
          <div className="flex flex-col items-center pt-10">
            <FileUpload onUploadSuccess={() => setActiveTab('overview')} />
          </div>
        );
      case 'customers':
        return <CustomersTable />;
      case 'analytics':
        return <AdvancedAnalyticsGrid />;
      default:
        return <div>Overview</div>;
    }
  };

  return (
    <div className="min-h-screen bg-dark text-white flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 ml-64 flex flex-col">
        <Topbar />
        
        <main className="flex-1 p-8 overflow-y-auto">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {renderContent()}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
