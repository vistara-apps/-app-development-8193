import React from 'react';
import { DocumentCard } from './DocumentCard';

export function DocumentList({ documents, onDocumentClick }) {
  if (documents.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="space-y-3">
          <p className="text-lg font-medium text-text">No documents yet</p>
          <p className="text-text-muted">Start by scanning your first document above</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-text">Your Documents</h2>
        <span className="text-sm text-text-muted">{documents.length} documents</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {documents.map((document) => (
          <DocumentCard
            key={document.id}
            document={document}
            onClick={() => onDocumentClick(document)}
          />
        ))}
      </div>
    </div>
  );
}