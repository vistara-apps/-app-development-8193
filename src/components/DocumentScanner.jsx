import React, { useState, useRef } from 'react';
import { Camera, Upload, Scan } from 'lucide-react';

export function DocumentScanner({ onScan, canScan, scanCount, maxScans }) {
  const [isScanning, setIsScanning] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (file) => {
    if (!file || !canScan) return;

    setIsScanning(true);
    
    // Simulate scanning process
    setTimeout(() => {
      onScan(file);
      setIsScanning(false);
    }, 2000);
  };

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
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const quotaText = maxScans ? `${scanCount}/${maxScans} scans used` : 'Unlimited scans';

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text">Scan Document</h2>
        <span className="text-sm text-text-muted">{quotaText}</span>
      </div>
      
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          dragActive 
            ? 'border-primary bg-primary/5' 
            : canScan 
              ? 'border-border hover:border-primary/50' 
              : 'border-border bg-bg-secondary opacity-50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {isScanning ? (
          <div className="space-y-4">
            <div className="flex items-center justify-center">
              <Scan className="w-12 h-12 text-primary animate-pulse-slow" />
            </div>
            <div>
              <p className="text-lg font-medium text-text">Processing Document...</p>
              <p className="text-sm text-text-muted">Extracting text and analyzing content</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-center">
              <Camera className="w-12 h-12 text-text-muted" />
            </div>
            <div>
              <p className="text-lg font-medium text-text">
                {canScan ? 'Scan a Document' : 'Scan Limit Reached'}
              </p>
              <p className="text-sm text-text-muted">
                {canScan 
                  ? 'Take a photo or upload an image of receipts, invoices, contracts'
                  : 'Upgrade to Pro for unlimited scans'
                }
              </p>
            </div>
            
            {canScan && (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover transition-colors"
                >
                  <Upload className="w-5 h-5" />
                  <span>Upload File</span>
                </button>
                
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center space-x-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent-hover transition-colors"
                >
                  <Camera className="w-5 h-5" />
                  <span>Take Photo</span>
                </button>
              </div>
            )}
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.pdf"
          onChange={handleFileInput}
          className="hidden"
          disabled={!canScan || isScanning}
        />
      </div>
    </div>
  );
}