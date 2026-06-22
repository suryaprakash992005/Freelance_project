import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send, Paperclip, Search, Phone, Video, MoreHorizontal,
  Image, File, Check, CheckCheck, Circle
} from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Avatar } from '../../components/ui/Avatar';
import { mockConversations, mockMessages } from '../../data/mockData';
import { Message } from '../../types';
import clsx from 'clsx';
import { useAuth } from '../../contexts/AuthContext';

export const MessagingPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedConv, setSelectedConv] = useState(mockConversations[0]);
  const [messages, setMessages] = useState<Message[]>(mockMessages.filter(m => m.conversationId === 'conv1'));
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      conversationId: selectedConv.id,
      senderId: user?.id || 'c1',
      content: input.trim(),
      type: 'text',
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    // Simulate typing reply
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const reply: Message = {
        id: `msg_${Date.now()}_reply`,
        conversationId: selectedConv.id,
        senderId: 'f1',
        content: 'Thanks for your message! I\'ll get back to you shortly.',
        type: 'text',
        timestamp: new Date().toISOString(),
        isRead: false,
      };
      setMessages(prev => [...prev, reply]);
    }, 2500);
  };

  const otherParticipant = selectedConv.participants.find(p => p.id !== (user?.id || 'c1'));

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-8rem)] flex rounded-2xl overflow-hidden border border-gray-100 dark:border-white/[0.06] bg-white dark:bg-surface-dark-2">
        {/* Conversations Sidebar */}
        <div className="w-72 flex-shrink-0 border-r border-gray-100 dark:border-white/[0.06] flex flex-col hidden sm:flex">
          {/* Header */}
          <div className="px-4 py-4 border-b border-gray-100 dark:border-white/[0.06]">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3">Messages</h2>
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input type="search" placeholder="Search conversations..." className="input pl-8 py-2 text-xs" aria-label="Search conversations" />
            </div>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto">
            {mockConversations.map(conv => {
              const other = conv.participants.find(p => p.id !== (user?.id || 'c1'));
              const isSelected = selectedConv.id === conv.id;
              return (
                <button
                  key={conv.id}
                  onClick={() => {
                    setSelectedConv(conv);
                    setMessages(mockMessages.filter(m => m.conversationId === conv.id));
                  }}
                  className={clsx(
                    'w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-left',
                    isSelected && 'bg-brand-50 dark:bg-brand-900/15'
                  )}
                >
                  <Avatar name={other?.name || '?'} size="md" online />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-sm font-semibold text-gray-800 dark:text-white truncate">{other?.name}</span>
                      <span className="text-[10px] text-gray-400 flex-shrink-0">
                        {new Date(conv.lastMessage.timestamp).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{conv.lastMessage.content}</p>
                      {conv.unreadCount > 0 && (
                        <span className="ml-1 w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                    {conv.projectTitle && (
                      <div className="text-[10px] text-brand-500 dark:text-brand-400 mt-0.5 truncate">📁 {conv.projectTitle}</div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-white/[0.06]">
            <div className="flex items-center gap-3">
              <Avatar name={otherParticipant?.name || '?'} size="md" online />
              <div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{otherParticipant?.name}</div>
                <div className="text-xs text-emerald-500">● Online now</div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="btn-ghost btn p-2 rounded-xl" title="Voice call"><Phone size={17} /></button>
              <button className="btn-ghost btn p-2 rounded-xl" title="Video call"><Video size={17} /></button>
              <button className="btn-ghost btn p-2 rounded-xl" title="More options"><MoreHorizontal size={17} /></button>
            </div>
          </div>

          {/* Project Context Banner */}
          {selectedConv.projectTitle && (
            <div className="mx-4 mt-3 px-4 py-2.5 rounded-xl bg-brand-50 dark:bg-brand-900/15 border border-brand-100 dark:border-brand-500/20 flex items-center gap-2 text-xs text-brand-700 dark:text-brand-300">
              <span className="font-medium">Project:</span> {selectedConv.projectTitle}
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
            {messages.map((msg, i) => {
              const isSelf = msg.senderId === (user?.id || 'c1');
              const showAvatar = !isSelf && (i === 0 || messages[i - 1].senderId !== msg.senderId);

              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={clsx('flex gap-2', isSelf && 'flex-row-reverse')}
                >
                  {!isSelf && (
                    <div className="w-7 flex-shrink-0">
                      {showAvatar && <Avatar name={otherParticipant?.name || '?'} size="xs" />}
                    </div>
                  )}
                  <div className={clsx('flex flex-col gap-0.5 max-w-[70%]', isSelf && 'items-end')}>
                    {msg.type === 'file' && msg.attachment ? (
                      <div className={clsx(
                        'flex items-center gap-2.5 rounded-2xl px-4 py-3',
                        isSelf ? 'rounded-br-sm bg-brand-600' : 'rounded-bl-sm bg-gray-100 dark:bg-white/10'
                      )}>
                        <div className={clsx('w-8 h-8 rounded-lg flex items-center justify-center', isSelf ? 'bg-white/20' : 'bg-brand-100 dark:bg-brand-900/30')}>
                          <File size={15} className={isSelf ? 'text-white' : 'text-brand-600'} />
                        </div>
                        <div>
                          <div className={clsx('text-xs font-medium', isSelf ? 'text-white' : 'text-gray-800 dark:text-gray-200')}>{msg.attachment.name}</div>
                          <div className={clsx('text-[10px]', isSelf ? 'text-white/70' : 'text-gray-400')}>
                            {(msg.attachment.size / 1024 / 1024).toFixed(1)} MB
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className={clsx(
                        'px-4 py-2.5 rounded-2xl text-sm leading-relaxed',
                        isSelf ? 'message-bubble-sent' : 'message-bubble-received'
                      )}>
                        {msg.content}
                      </div>
                    )}
                    <div className={clsx('flex items-center gap-1 text-[10px] text-gray-400', isSelf && 'flex-row-reverse')}>
                      {new Date(msg.timestamp).toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}
                      {isSelf && <CheckCheck size={11} className="text-brand-400" />}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Typing Indicator */}
            <AnimatePresence>
              {typing && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-2 items-center"
                >
                  <Avatar name={otherParticipant?.name || '?'} size="xs" />
                  <div className="bg-gray-100 dark:bg-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1">
                    {[0, 1, 2].map(i => (
                      <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input Bar */}
          <div className="px-4 pb-4">
            <div className="flex items-center gap-2 bg-gray-50 dark:bg-white/[0.06] border border-gray-200 dark:border-white/10 rounded-2xl p-2">
              <button className="btn-ghost btn p-2 rounded-xl" title="Attach file">
                <Paperclip size={17} />
              </button>
              <button className="btn-ghost btn p-2 rounded-xl" title="Send image">
                <Image size={17} />
              </button>
              <input
                type="text"
                placeholder="Type a message..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                className="flex-1 bg-transparent text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 outline-none px-2"
                aria-label="Message input"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className={clsx(
                  'btn p-2 rounded-xl transition-all duration-200',
                  input.trim()
                    ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-glow'
                    : 'bg-gray-200 dark:bg-white/10 text-gray-400 cursor-not-allowed'
                )}
                title="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
