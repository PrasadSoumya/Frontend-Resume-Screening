import React, { useState } from 'react';
import { FaCloudUploadAlt, FaFilePdf, FaTrash } from 'react-icons/fa';
import { motion } from 'framer-motion';

const UploadCard = ({ title, description, accept, multiple = false, onUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const [files, setFiles] = useState([]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (newFiles) => {
    const fileArray = Array.from(newFiles);
    if (multiple) {
      setFiles(prev => [...prev, ...fileArray]);
      onUpload && onUpload([...files, ...fileArray]);
    } else {
      setFiles([fileArray[0]]);
      onUpload && onUpload([fileArray[0]]);
    }
  };

  const removeFile = (indexToRemove) => {
    const newFiles = files.filter((_, index) => index !== indexToRemove);
    setFiles(newFiles);
    onUpload && onUpload(newFiles);
  };

  return (
    <div className="card p-6 h-full flex flex-col">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{description}</p>
      
      <div 
        className={`flex-grow border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-6 transition-colors ${
          dragActive ? 'border-primary bg-blue-50 dark:bg-blue-900/10' : 'border-gray-300 dark:border-gray-600 hover:border-primary/50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <FaCloudUploadAlt className="w-12 h-12 text-gray-400 dark:text-gray-500 mb-4" />
        <p className="text-sm text-gray-600 dark:text-gray-400 text-center mb-4">
          <span className="font-semibold text-primary cursor-pointer hover:underline relative">
            Click to upload
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              accept={accept} 
              multiple={multiple} 
              onChange={handleChange} 
            />
          </span> or drag and drop
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-500">
          PDF up to 10MB
        </p>
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2 max-h-40 overflow-y-auto pr-2">
          {files.map((file, index) => (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              key={index} 
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-dark-bg rounded-lg border border-gray-100 dark:border-dark-border"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <FaFilePdf className="text-red-500 flex-shrink-0" />
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{file.name}</span>
              </div>
              <button 
                onClick={() => removeFile(index)}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
              >
                <FaTrash className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UploadCard;
