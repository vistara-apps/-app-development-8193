import { useState, useEffect } from 'react';

// Mock data for demonstration
const mockDocuments = [
  {
    id: '1',
    userId: 'user1',
    originalFileUrl: 'receipt_1.jpg',
    docType: 'receipt',
    detectedLanguage: 'en',
    ocrText: 'STARBUCKS\n123 Main St\nCoffee: $4.50\nTax: $0.45\nTotal: $4.95',
    extractedData: {
      vendor: 'Starbucks',
      amount: '4.95',
      date: '2024-01-15',
      tax: '0.45'
    },
    tags: ['coffee', 'food', 'receipt'],
    uploadedAt: '2024-01-15T10:30:00Z',
    status: 'processed'
  },
  {
    id: '2',
    userId: 'user1',
    originalFileUrl: 'contract_1.pdf',
    docType: 'contract',
    detectedLanguage: 'en',
    ocrText: 'SERVICE AGREEMENT\nThis agreement is between Company A and Company B...',
    summary: 'This is a standard service agreement with a 30-day termination clause and $50,000 liability cap. Payment terms are net 30 days.',
    extractedData: {
      vendor: 'Company B',
      date: '2024-01-10'
    },
    tags: ['contract', 'legal', 'business'],
    uploadedAt: '2024-01-10T14:20:00Z',
    status: 'processed'
  }
];

export function useDocuments() {
  const [documents, setDocuments] = useState(mockDocuments);
  const [scanCount, setScanCount] = useState(2);

  const addDocument = async (file) => {
    // Simulate API call with delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    const newDocument = {
      id: Date.now().toString(),
      userId: 'user1',
      originalFileUrl: file.name,
      docType: detectDocumentType(file.name),
      detectedLanguage: 'en',
      ocrText: generateMockOCRText(file.name),
      extractedData: generateMockExtractedData(file.name),
      tags: generateMockTags(file.name),
      uploadedAt: new Date().toISOString(),
      status: 'processed'
    };

    // Add translation if language is not English
    if (Math.random() > 0.7) {
      newDocument.detectedLanguage = 'es';
      newDocument.translatedText = 'This is a translated version of the document text...';
    }

    // Add AI summary for contracts
    if (newDocument.docType === 'contract') {
      newDocument.summary = 'AI-generated summary: This document contains important clauses regarding payment terms, liability limits, and termination conditions.';
    }

    setDocuments(prev => [newDocument, ...prev]);
    setScanCount(prev => prev + 1);

    return newDocument;
  };

  const updateDocument = (documentId, updates) => {
    setDocuments(prev => 
      prev.map(doc => 
        doc.id === documentId ? { ...doc, ...updates } : doc
      )
    );
  };

  const searchDocuments = (query) => {
    const lowercaseQuery = query.toLowerCase();
    return documents.filter(doc => 
      doc.ocrText.toLowerCase().includes(lowercaseQuery) ||
      doc.extractedData?.vendor?.toLowerCase().includes(lowercaseQuery) ||
      doc.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery)) ||
      doc.docType.toLowerCase().includes(lowercaseQuery)
    );
  };

  const canScan = scanCount < 10; // Free tier limit

  return {
    documents,
    addDocument,
    updateDocument,
    searchDocuments,
    scanCount,
    canScan
  };
}

function detectDocumentType(filename) {
  const name = filename.toLowerCase();
  if (name.includes('receipt')) return 'receipt';
  if (name.includes('invoice')) return 'invoice';
  if (name.includes('contract')) return 'contract';
  if (name.includes('medical')) return 'medical';
  if (name.includes('tax')) return 'tax';
  if (name.includes('travel')) return 'travel';
  if (name.includes('warranty')) return 'warranty';
  return 'receipt'; // default
}

function generateMockOCRText(filename) {
  const type = detectDocumentType(filename);
  switch (type) {
    case 'receipt':
      return `RESTAURANT ABC\n123 Main Street\nBurger: $12.99\nFries: $3.99\nDrink: $2.99\nSubtotal: $19.97\nTax: $1.60\nTotal: $21.57`;
    case 'invoice':
      return `INVOICE #INV-2024-001\nBill To: Customer Name\nService: Consulting\nAmount: $1,500.00\nDue Date: 30 days`;
    case 'contract':
      return `SERVICE AGREEMENT\nThis agreement is made between parties...\nTermination: 30 days notice\nLiability: Limited to $50,000`;
    default:
      return `Document content extracted from ${filename}...`;
  }
}

function generateMockExtractedData(filename) {
  const type = detectDocumentType(filename);
  switch (type) {
    case 'receipt':
      return {
        vendor: 'Restaurant ABC',
        amount: '21.57',
        date: new Date().toISOString().split('T')[0],
        tax: '1.60'
      };
    case 'invoice':
      return {
        vendor: 'Service Provider',
        amount: '1500.00',
        date: new Date().toISOString().split('T')[0]
      };
    default:
      return {
        vendor: 'Unknown',
        date: new Date().toISOString().split('T')[0]
      };
  }
}

function generateMockTags(filename) {
  const type = detectDocumentType(filename);
  const commonTags = {
    receipt: ['receipt', 'expense', 'food'],
    invoice: ['invoice', 'business', 'payment'],
    contract: ['contract', 'legal', 'agreement'],
    medical: ['medical', 'health', 'insurance'],
    tax: ['tax', 'finance', 'annual'],
    travel: ['travel', 'expense', 'trip'],
    warranty: ['warranty', 'product', 'guarantee']
  };
  return commonTags[type] || ['document'];
}