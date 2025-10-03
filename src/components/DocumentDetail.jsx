import React, { useState } from 'react';
import { ArrowLeft, Download, Share2, Globe, Zap, ExternalLink, Eye } from 'lucide-react';

export function DocumentDetail({ document, onBack, onUpdate }) {
  const [showTranslation, setShowTranslation] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const handleExport = (destination) => {
    console.log(`Exporting to ${destination}:`, document.extractedData);
    // Simulate export
    alert(`Document exported to ${destination} successfully!`);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="flex items-center justify-center w-10 h-10 bg-bg-secondary rounded-lg hover:bg-surface-hover transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-text" />
        </button>
        <div>
          <h1 className="text-2xl font-semibold text-text">
            {document.extractedData?.vendor || `${document.docType} Document`}
          </h1>
          <p className="text-text-muted">{formatDate(document.uploadedAt)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Document Preview */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-text">Document Preview</h2>
          <div className="bg-surface border border-border rounded-lg p-6 text-center">
            <div className="w-full h-64 bg-bg-secondary rounded-lg flex items-center justify-center">
              <div className="text-center space-y-2">
                <Eye className="w-12 h-12 text-text-muted mx-auto" />
                <p className="text-text-muted">Document preview would appear here</p>
                <p className="text-xs text-text-muted">Original file: {document.originalFileUrl}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Extracted Data */}
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-text">Extracted Information</h2>
          
          {document.extractedData && (
            <div className="bg-surface border border-border rounded-lg p-4 space-y-4">
              {document.extractedData.vendor && (
                <div>
                  <label className="text-sm font-medium text-text-muted">Vendor</label>
                  <p className="text-text">{document.extractedData.vendor}</p>
                </div>
              )}
              
              {document.extractedData.amount && (
                <div>
                  <label className="text-sm font-medium text-text-muted">Amount</label>
                  <p className="text-xl font-semibold text-text">${document.extractedData.amount}</p>
                </div>
              )}
              
              {document.extractedData.date && (
                <div>
                  <label className="text-sm font-medium text-text-muted">Date</label>
                  <p className="text-text">{document.extractedData.date}</p>
                </div>
              )}
              
              {document.extractedData.tax && (
                <div>
                  <label className="text-sm font-medium text-text-muted">Tax</label>
                  <p className="text-text">${document.extractedData.tax}</p>
                </div>
              )}
              
              {document.docType && (
                <div>
                  <label className="text-sm font-medium text-text-muted">Document Type</label>
                  <p className="text-text capitalize">{document.docType}</p>
                </div>
              )}
            </div>
          )}

          {/* Export Options */}
          <div className="space-y-3">
            <h3 className="font-medium text-text">Export Options</h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleExport('QuickBooks')}
                className="flex items-center space-x-2 px-3 py-2 bg-primary text-white rounded-lg text-sm hover:bg-primary-hover transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>QuickBooks</span>
              </button>
              <button
                onClick={() => handleExport('Xero')}
                className="flex items-center space-x-2 px-3 py-2 bg-accent text-white rounded-lg text-sm hover:bg-accent-hover transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Xero</span>
              </button>
              <button
                onClick={() => handleExport('Google Sheets')}
                className="flex items-center space-x-2 px-3 py-2 bg-surface border border-border text-text rounded-lg text-sm hover:bg-surface-hover transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Sheets</span>
              </button>
              <button
                onClick={() => handleExport('CSV')}
                className="flex items-center space-x-2 px-3 py-2 bg-surface border border-border text-text rounded-lg text-sm hover:bg-surface-hover transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>CSV</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* OCR Text and Features */}
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-medium text-text">Document Content</h2>
          <div className="flex space-x-2">
            {document.detectedLanguage && document.detectedLanguage !== 'en' && (
              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className="flex items-center space-x-2 px-3 py-2 bg-accent/10 text-accent rounded-lg text-sm hover:bg-accent/20 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{showTranslation ? 'Original' : 'Translate'}</span>
              </button>
            )}
            
            {document.summary && (
              <button
                onClick={() => setShowSummary(!showSummary)}
                className="flex items-center space-x-2 px-3 py-2 bg-primary/10 text-primary rounded-lg text-sm hover:bg-primary/20 transition-colors"
              >
                <Zap className="w-4 h-4" />
                <span>{showSummary ? 'Full Text' : 'AI Summary'}</span>
              </button>
            )}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-lg p-6">
          {showSummary && document.summary ? (
            <div className="space-y-3">
              <h3 className="font-medium text-text">AI Summary</h3>
              <p className="text-text-muted leading-relaxed">{document.summary}</p>
            </div>
          ) : (
            <div className="space-y-3">
              <h3 className="font-medium text-text">
                {showTranslation && document.translatedText ? 'Translated Text' : 'Extracted Text'}
              </h3>
              <p className="text-text-muted leading-relaxed whitespace-pre-wrap">
                {showTranslation && document.translatedText 
                  ? document.translatedText 
                  : document.ocrText
                }
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tags */}
      {document.tags && document.tags.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-medium text-text">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {document.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}