import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DocumentScanner } from './components/DocumentScanner';
import { DocumentList } from './components/DocumentList';
import { DocumentDetail } from './components/DocumentDetail';
import { SearchBar } from './components/SearchBar';
import { SubscriptionModal } from './components/SubscriptionModal';
import { TeamHub } from './components/TeamHub';
import { useDocuments } from './hooks/useDocuments';
import { useSubscription } from './hooks/useSubscription';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  
  const { 
    documents, 
    addDocument, 
    updateDocument, 
    searchDocuments,
    scanCount,
    canScan 
  } = useDocuments();
  
  const { 
    subscription, 
    upgradeSubscription 
  } = useSubscription();

  const filteredDocuments = searchQuery 
    ? searchDocuments(searchQuery) 
    : documents;

  const handleScanDocument = async (file) => {
    if (!canScan && subscription.tier === 'free') {
      setShowSubscriptionModal(true);
      return;
    }

    try {
      const newDocument = await addDocument(file);
      setSelectedDocument(newDocument);
      setCurrentView('detail');
    } catch (error) {
      console.error('Error scanning document:', error);
    }
  };

  const handleViewDocument = (document) => {
    setSelectedDocument(document);
    setCurrentView('detail');
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedDocument(null);
  };

  const handleUpgrade = async (tier) => {
    await upgradeSubscription(tier);
    setShowSubscriptionModal(false);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'detail':
        return (
          <DocumentDetail
            document={selectedDocument}
            onBack={handleBackToHome}
            onUpdate={updateDocument}
          />
        );
      case 'team':
        return (
          <TeamHub
            onBack={handleBackToHome}
            documents={documents.filter(doc => doc.teamId)}
          />
        );
      default:
        return (
          <div className="space-y-6">
            <SearchBar 
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search documents..."
            />
            
            <DocumentScanner 
              onScan={handleScanDocument}
              canScan={canScan}
              scanCount={scanCount}
              maxScans={subscription.tier === 'free' ? 10 : null}
            />
            
            <DocumentList
              documents={filteredDocuments}
              onDocumentClick={handleViewDocument}
            />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        subscription={subscription}
        onUpgrade={() => setShowSubscriptionModal(true)}
        onTeamHub={() => setCurrentView('team')}
        showTeamHub={subscription.tier === 'team'}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {renderContent()}
      </main>

      {showSubscriptionModal && (
        <SubscriptionModal
          currentTier={subscription.tier}
          onUpgrade={handleUpgrade}
          onClose={() => setShowSubscriptionModal(false)}
        />
      )}
    </div>
  );
}

export default App;