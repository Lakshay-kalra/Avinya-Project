import React from 'react';
import ChatWindow from '../components/messages/ChatWindow';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/common/EmptyState';
import { MessageSquare } from 'lucide-react';

export default function MessagesPage({ messageUserId }) {
  const { user, openAuthModal } = useAuth();

  if (!user) {
    return (
      <div className="layout-content">
        <EmptyState
          icon={MessageSquare}
          title="Sign in to Chat"
          description="Log in to start direct real-time messaging with your campus connections."
          actionText="Sign In"
          onAction={() => openAuthModal('login')}
        />
      </div>
    );
  }

  return (
    <div className="layout-content">
      <ChatWindow initialContactId={messageUserId} />
    </div>
  );
}
