import React, { useState, useEffect, useRef } from 'react';
import { Send, User, MessageSquare, Search, ArrowLeft } from 'lucide-react';
import Avatar from '../common/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { api } from '../../services/api';

export default function ChatWindow({ initialContactId }) {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [conversations, setConversations] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [searchFilter, setSearchFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [mobileShowChat, setMobileShowChat] = useState(Boolean(initialContactId));
  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadConversations();
  }, [user]);

  useEffect(() => {
    if (selectedContact) {
      loadMessages(selectedContact.id);
    }
  }, [selectedContact]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadConversations = async () => {
    try {
      setLoading(true);
      const res = await api.getConversations();
      if (res.success) {
        const list = res.data || [];
        setConversations(list);

        if (initialContactId) {
          const match = list.find(c => c.id === parseInt(initialContactId));
          if (match) {
            setSelectedContact(match);
          } else {
            // Load user profile to start new conversation
            const uRes = await api.getUserById(initialContactId);
            if (uRes.success) {
              const newContact = {
                id: uRes.data.id,
                name: uRes.data.name,
                avatar: uRes.data.avatar,
                branch: uRes.data.branch,
                year: uRes.data.year
              };
              setSelectedContact(newContact);
            }
          }
        } else if (list.length > 0 && !selectedContact) {
          setSelectedContact(list[0]);
        }
      }
    } catch (err) {
      console.error('Failed to load conversations:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (contactId) => {
    try {
      const res = await api.getMessages(contactId);
      if (res.success) {
        setMessages(res.data || []);
      }
    } catch (err) {
      showToast('Failed to load messages', 'error');
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedContact) return;

    const text = inputText.trim();
    setInputText('');

    // Optimistic message
    const tempMsg = {
      id: Date.now(),
      sender_id: user.id,
      receiver_id: selectedContact.id,
      content: text,
      created_at: new Date().toISOString(),
      sender_name: user.name,
      sender_avatar: user.avatar
    };

    setMessages(prev => [...prev, tempMsg]);

    try {
      const res = await api.sendMessage(selectedContact.id, text);
      if (res.success) {
        // Update contact last message in sidebar
        setConversations(prev => prev.map(c => c.id === selectedContact.id ? { ...c, last_message: text, last_message_time: new Date().toISOString() } : c));
      }
    } catch (err) {
      showToast('Failed to send message', 'error');
    }
  };

  const filteredConversations = conversations.filter(c => 
    c.name.toLowerCase().includes(searchFilter.toLowerCase()) || 
    (c.branch && c.branch.toLowerCase().includes(searchFilter.toLowerCase()))
  );

  return (
    <div
      className={`card animate-fade-in chat-shell${mobileShowChat && selectedContact ? ' is-chat-open' : ''}`}
    >
      {/* Left Contacts Sidebar */}
      <div className="chat-sidebar">
        {/* Contacts Header */}
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '17px', fontWeight: '800', marginBottom: '10px' }}>Messages</h3>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-sm)',
            padding: '6px 12px'
          }}>
            <Search size={14} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search chat..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '12.5px',
                width: '100%'
              }}
            />
          </div>
        </div>

        {/* Conversation List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
          {filteredConversations.length === 0 ? (
            <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
              No messages found. Connect with campus students to chat!
            </div>
          ) : (
            filteredConversations.map((contact) => {
              const isSelected = selectedContact?.id === contact.id;
              return (
                <div
                  key={contact.id}
                  onClick={() => {
                    setSelectedContact(contact);
                    setMobileShowChat(true);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: isSelected ? 'var(--bg-card)' : 'transparent',
                    border: isSelected ? '1px solid var(--border-color)' : '1px solid transparent',
                    cursor: 'pointer',
                    marginBottom: '4px',
                    transition: 'all 0.15s ease'
                  }}
                  className="conversation-item"
                >
                  <Avatar src={contact.avatar} name={contact.name} size={42} isOnline={true} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                      <h5 style={{
                        fontSize: '13.5px',
                        fontWeight: '700',
                        color: isSelected ? 'var(--accent)' : 'var(--text-primary)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {contact.name}
                      </h5>
                      {contact.unread_count > 0 && (
                        <span className="badge badge-accent" style={{ fontSize: '9px', padding: '1px 5px' }}>
                          {contact.unread_count}
                        </span>
                      )}
                    </div>
                    <p style={{
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {contact.last_message || contact.branch || 'Start a conversation'}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Right Chat Area */}
      <div className="chat-panel" style={{ backgroundColor: 'var(--bg-primary)' }}>
        {selectedContact ? (
          <>
            {/* Chat Top Bar */}
            <div style={{
              padding: '14px 16px',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: 'var(--bg-secondary)',
              gap: '10px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <button
                  type="button"
                  className="btn-icon btn-secondary chat-mobile-back"
                  onClick={() => setMobileShowChat(false)}
                  aria-label="Back to conversations"
                  style={{ width: '34px', height: '34px', borderRadius: '50%', flexShrink: 0, alignItems: 'center', justifyContent: 'center' }}
                >
                  <ArrowLeft size={16} />
                </button>
                <Avatar src={selectedContact.avatar} name={selectedContact.name} size={40} isOnline={true} />
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)' }}>
                    {selectedContact.name}
                  </h4>
                  <p style={{ fontSize: '11.5px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ width: '6px', height: '6px', backgroundColor: '#10b981', borderRadius: '50%' }} />
                    Active on campus
                  </p>
                </div>
              </div>
              <span className="badge badge-secondary">{selectedContact.branch}</span>
            </div>

            {/* Messages Feed */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {messages.length === 0 ? (
                <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                  <MessageSquare size={36} color="var(--accent)" style={{ margin: '0 auto 10px auto', opacity: 0.8 }} />
                  <p>Send a message to say hello to {selectedContact.name}!</p>
                </div>
              ) : (
                messages.map((msg, index) => {
                  const isMe = msg.sender_id === user.id;
                  const time = new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                  return (
                    <div
                      key={msg.id || index}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: isMe ? 'flex-end' : 'flex-start',
                        maxWidth: '75%',
                        alignSelf: isMe ? 'flex-end' : 'flex-start'
                      }}
                    >
                      <div
                        style={{
                          padding: '10px 16px',
                          borderRadius: isMe ? '16px 16px 2px 16px' : '16px 16px 16px 2px',
                          backgroundColor: isMe ? 'var(--accent)' : 'var(--bg-card)',
                          color: isMe ? '#ffffff' : 'var(--text-primary)',
                          border: isMe ? 'none' : '1px solid var(--border-color)',
                          fontSize: '14px',
                          lineHeight: '1.45',
                          boxShadow: 'var(--shadow-sm)',
                          wordBreak: 'break-word'
                        }}
                      >
                        {msg.content}
                      </div>
                      <span style={{ fontSize: '10.5px', color: 'var(--text-muted)', marginTop: '3px', padding: '0 4px' }}>
                        {time}
                      </span>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Message Footer */}
            <form onSubmit={handleSendMessage} style={{
              padding: '14px 20px',
              borderTop: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-secondary)',
              display: 'flex',
              gap: '12px'
            }}>
              <input
                type="text"
                placeholder={`Message ${selectedContact.name}...`}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                style={{
                  flex: 1,
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-full)',
                  padding: '10px 18px',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="btn btn-primary"
                style={{ borderRadius: 'var(--radius-full)', width: '44px', height: '44px', padding: 0 }}
              >
                <Send size={18} />
              </button>
            </form>
          </>
        ) : (
          <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)' }}>
            <MessageSquare size={48} color="var(--accent)" style={{ margin: '0 auto 12px auto' }} />
            <h4>Select a student to chat</h4>
            <p style={{ fontSize: '13px' }}>Start messaging your connected classmates and club members.</p>
          </div>
        )}
      </div>
    </div>
  );
}
