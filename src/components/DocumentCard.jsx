import React from 'react';
import { Calendar, FileText, Globe, Zap } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export function DocumentCard({ document, onClick }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDocumentIcon = (type) => {
    switch (type) {
      case 'receipt':
        return '🧾';
      case 'invoice':
        return '📄';
      case 'contract':
        return '📋';
      case 'medical':
        return '🏥';
      case 'tax':
        return '📊';
      case 'travel':
        return '✈️';
      case 'warranty':
        return '🛡️';
      default:
        return '📄';
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-surface border border-border rounded-lg p-4 hover:shadow-card-hover transition-all cursor-pointer group"
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">{getDocumentIcon(document.docType)}</div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-text truncate group-hover:text-primary transition-colors">
                {document.extractedData?.vendor || `${document.docType} Document`}
              </h3>
              <p className="text-sm text-text-muted truncate">
                {document.extractedData?.amount && `$${document.extractedData.amount}`}
              </p>
            </div>
          </div>
          <StatusBadge status={document.status || 'processed'} />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs text-text-muted">
            <Calendar className="w-3 h-3" />
            <span>{formatDate(document.uploadedAt)}</span>
          </div>
          
          {document.detectedLanguage && document.detectedLanguage !== 'en' && (
            <div className="flex items-center space-x-2 text-xs text-accent">
              <Globe className="w-3 h-3" />
              <span>Translated from {document.detectedLanguage.toUpperCase()}</span>
            </div>
          )}
          
          {document.summary && (
            <div className="flex items-center space-x-2 text-xs text-primary">
              <Zap className="w-3 h-3" />
              <span>AI Summary Available</span>
            </div>
          )}
        </div>
        
        {document.tags && document.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {document.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md"
              >
                {tag}
              </span>
            ))}
            {document.tags.length > 3 && (
              <span className="px-2 py-1 bg-bg-secondary text-text-muted text-xs rounded-md">
                +{document.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}