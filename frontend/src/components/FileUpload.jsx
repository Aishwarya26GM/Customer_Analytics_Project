import React, { useState } from 'react';
import { UploadCloud, File, CheckCircle, AlertCircle } from 'lucide-react';
import { uploadData } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';

const FileUpload = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setStatus(null);
    try {
      // Artificially wait 2.5 seconds for a cool "Processing" animation effect!
      await new Promise(resolve => setTimeout(resolve, 2500));
      const res = await uploadData(file);
      setStatus('success');
      // Wait 1.5 seconds so user reads success message before navigating away
      if(onUploadSuccess) {
          setTimeout(() => onUploadSuccess(res.records_processed), 1500);
      }
      setTimeout(() => setFile(null), 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel p-8 rounded-2xl max-w-2xl mx-auto w-full">
      <h2 className="text-2xl font-semibold mb-6">Data Intake Node</h2>
      
      <div 
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="border-2 border-dashed border-white/20 hover:border-primary/50 rounded-xl p-12 flex flex-col items-center justify-center transition-colors bg-white/5 relative cursor-pointer group"
        onClick={() => document.getElementById('file-upload').click()}
      >
        <input 
          id="file-upload" 
          type="file" 
          accept=".csv" 
          className="hidden" 
          onChange={handleFileChange}
        />
        
        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div 
              key="upload"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full glass-panel flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <UploadCloud className="text-primary w-8 h-8" />
              </div>
              <p className="text-lg font-medium mb-1">Click to browse or drag file here</p>
              <p className="text-gray-400 text-sm">Supported formats: CSV</p>
            </motion.div>
          ) : (
            <motion.div 
              key="file"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center"
            >
              <File className="text-secondary w-12 h-12 mb-3" />
              <p className="text-lg font-medium text-white">{file.name}</p>
              <p className="text-gray-400 text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {file && (
        <div className="mt-6 flex flex-col items-center">
          <button 
            onClick={handleUpload}
            disabled={loading}
            className={`px-8 py-3 rounded-lg font-semibold w-full flex justify-center items-center gap-2 ${
              loading 
                ? 'bg-gray-600 cursor-not-allowed' 
                : 'bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_20px_rgba(99,102,241,0.4)]'
            } transition-all`}
          >
            {loading ? (
              <span className="animate-pulse">Processing Data...</span>
            ) : (
              <>Initialize Processing Pipeline</>
            )}
          </button>
          
          {status === 'success' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-center gap-2 text-green-400">
              <CheckCircle size={20} /> Data successfully ingested into the warehouse!
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex items-center gap-2 text-red-400">
              <AlertCircle size={20} /> Error processing file. Please check format.
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
