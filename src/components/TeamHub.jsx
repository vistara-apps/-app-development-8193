import React, { useState } from 'react';
import { ArrowLeft, Users, Shield, Activity, Plus } from 'lucide-react';
import { DocumentList } from './DocumentList';

export function TeamHub({ onBack, documents }) {
  const [activeTab, setActiveTab] = useState('documents');

  const tabs = [
    { id: 'documents', label: 'Shared Documents', icon: null },
    { id: 'members', label: 'Team Members', icon: Users },
    { id: 'activity', label: 'Activity Log', icon: Activity },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'documents':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-text">Shared Documents</h3>
              <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-hover transition-colors">
                <Plus className="w-4 h-4" />
                <span>Share Document</span>
              </button>
            </div>
            {documents.length > 0 ? (
              <DocumentList documents={documents} onDocumentClick={() => {}} />
            ) : (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-text-muted mx-auto mb-4" />
                <p className="text-lg font-medium text-text">No shared documents yet</p>
                <p className="text-text-muted">Start sharing documents with your team</p>
              </div>
            )}
          </div>
        );
      
      case 'members':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-text">Team Members</h3>
              <button className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors">
                <Plus className="w-4 h-4" />
                <span>Invite Member</span>
              </button>
            </div>
            
            <div className="space-y-3">
              {[
                { name: 'John Doe', email: 'john@company.com', role: 'admin' },
                { name: 'Jane Smith', email: 'jane@company.com', role: 'editor' },
                { name: 'Bob Johnson', email: 'bob@company.com', role: 'viewer' },
              ].map((member, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-surface border border-border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-medium">{member.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <p className="font-medium text-text">{member.name}</p>
                      <p className="text-sm text-text-muted">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                      member.role === 'admin' ? 'bg-primary/10 text-primary' :
                      member.role === 'editor' ? 'bg-accent/10 text-accent' :
                      'bg-warning/10 text-warning'
                    }`}>
                      {member.role}
                    </span>
                    <Shield className="w-4 h-4 text-text-muted" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'activity':
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-text">Recent Activity</h3>
            
            <div className="space-y-3">
              {[
                { user: 'John Doe', action: 'shared', item: 'Contract_ABC.pdf', time: '2 hours ago' },
                { user: 'Jane Smith', action: 'commented on', item: 'Invoice_123.pdf', time: '4 hours ago' },
                { user: 'Bob Johnson', action: 'viewed', item: 'Receipt_XYZ.jpg', time: '1 day ago' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-surface border border-border rounded-lg">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <Activity className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-text">
                      <span className="font-medium">{activity.user}</span> {activity.action}{' '}
                      <span className="font-medium">{activity.item}</span>
                    </p>
                    <p className="text-sm text-text-muted">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return null;
    }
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
          <h1 className="text-2xl font-semibold text-text">Team Hub</h1>
          <p className="text-text-muted">Collaborate and share documents with your team</p>
        </div>
      </div>

      <div className="border-b border-border">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-text-muted hover:text-text'
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {renderTabContent()}
    </div>
  );
}