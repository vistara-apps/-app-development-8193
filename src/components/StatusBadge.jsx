import React from 'react';

export function StatusBadge({ status }) {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'processing':
        return {
          text: 'Processing',
          className: 'bg-warning/10 text-warning'
        };
      case 'processed':
        return {
          text: 'Ready',
          className: 'bg-success/10 text-success'
        };
      case 'error':
        return {
          text: 'Error',
          className: 'bg-error/10 text-error'
        };
      default:
        return {
          text: 'Ready',
          className: 'bg-success/10 text-success'
        };
    }
  };

  const config = getStatusConfig(status);

  return (
    <span className={`px-2 py-1 rounded-md text-xs font-medium ${config.className}`}>
      {config.text}
    </span>
  );
}