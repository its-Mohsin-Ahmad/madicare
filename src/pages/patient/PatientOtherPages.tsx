import React, { useState } from 'react';
import { Send, CheckCheck, Paperclip } from 'lucide-react';
import { INITIAL_CONVERSATIONS, type Conversation } from '../../data/notifications';
import { useApp } from '../../context/AppContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input, Checkbox } from '../../components/forms';
import { StatusBadge } from '../../components/common/StatusBadge';

/* ---- Shared Messages Component ---- */
export const MessagesPage: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = useState(conversations[0].id);
  const [text, setText] = useState('');
  const { showToast } = useApp();

  const activeConv = conversations.find((c) => c.id === activeId) || conversations[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: Date.now().toString(), sender: 'me', text, time: 'Just now' },
              ],
            }
          : c
      )
    );
    setText('');
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-[#07182D]">Messages</h1>
      <Card padding="none" className="grid grid-cols-1 md:grid-cols-12 min-h-[480px] overflow-hidden">
        <div className="md:col-span-4 border-r border-[#DCE6F0] bg-[#F4F8FC] p-3 space-y-2">
          {conversations.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              className={`w-full p-3 rounded-xl flex items-center gap-3 text-left transition-colors cursor-pointer ${
                c.id === activeId ? 'bg-white shadow-sm border border-[#DCE6F0]' : 'hover:bg-white/60'
              }`}
            >
              <img src={c.avatar} alt={c.name} className="w-10 h-10 rounded-full object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#07182D] truncate">{c.name}</p>
                <p className="text-xs text-[#52657A] truncate">{c.role}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="md:col-span-8 flex flex-col">
          <div className="p-4 border-b border-[#DCE6F0] flex items-center gap-3">
            <img src={activeConv.avatar} alt={activeConv.name} className="w-9 h-9 rounded-full object-cover" />
            <div>
              <p className="text-sm font-bold text-[#07182D]">{activeConv.name}</p>
              <p className="text-xs text-[#52657A]">{activeConv.role}</p>
            </div>
          </div>

          <div className="flex-1 p-4 space-y-3 overflow-y-auto max-h-80">
            {activeConv.messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col max-w-[75%] ${
                  m.sender === 'me' ? 'ml-auto items-end' : 'items-start'
                }`}
              >
                <div
                  className={`px-4 py-2.5 rounded-2xl text-sm ${
                    m.sender === 'me'
                      ? 'bg-[#0756A6] text-white rounded-br-xs'
                      : 'bg-[#EAF2F9] text-[#14213D] rounded-bl-xs'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[10px] text-[#52657A] mt-1">{m.time}</span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="p-3 border-t border-[#DCE6F0] flex items-center gap-2">
            <Button
              size="sm"
              type="button"
              onClick={() => showToast('Sample attachment UI clicked (Demo)', 'info')}
              className="!p-2.5"
            >
              <Paperclip className="w-4 h-4" />
            </Button>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-[#DCE6F0] text-sm focus:outline-none focus:border-[#0756A6]"
            />
            <Button type="submit" size="sm" leftIcon={<Send className="w-4 h-4" />}>
              Send
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};

/* ---- Shared Notifications Component ---- */
export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-[#07182D]">Notifications</h1>
        <Button size="sm" leftIcon={<CheckCheck className="w-4 h-4" />} onClick={markAllNotificationsRead}>
          Mark All as Read
        </Button>
      </div>
      <div className="space-y-3">
        {notifications.map((n) => (
          <Card key={n.id} className={`flex items-start justify-between gap-4 ${!n.read ? 'border-l-4 border-l-[#FF791F]' : ''}`}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <StatusBadge status={n.type} variant="info" />
                <span className="text-xs text-[#52657A]">{n.time}</span>
              </div>
              <h3 className="font-bold text-sm text-[#07182D]">{n.title}</h3>
              <p className="text-sm text-[#52657A] mt-0.5">{n.message}</p>
            </div>
            {!n.read && (
              <Button size="sm" onClick={() => markNotificationRead(n.id)}>
                Mark Read
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

/* ---- Shared Settings Component ---- */
export const SettingsPage: React.FC = () => {
  const { showToast } = useApp();
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="text-2xl font-bold text-[#07182D]">Account Settings</h1>
      <Card className="space-y-4">
        <h2 className="text-lg font-bold text-[#07182D]">Password &amp; Security</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Current Password" type="password" placeholder="••••••••" />
          <Input label="New Password" type="password" placeholder="••••••••" />
        </div>
        <Button size="sm" onClick={() => showToast('Password updated (Frontend Demo)', 'success')}>
          Update Password
        </Button>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-lg font-bold text-[#07182D]">Notification Preferences</h2>
        <Checkbox label="Email Appointment Reminders" checked={emailNotif} onChange={(e) => setEmailNotif(e.target.checked)} />
        <Checkbox label="SMS Lab Report Alerts" checked={smsNotif} onChange={(e) => setSmsNotif(e.target.checked)} />
        <div className="pt-2">
          <Button size="sm" onClick={() => showToast('Preferences saved (Demo)', 'success')}>
            Save Preferences
          </Button>
        </div>
      </Card>
    </div>
  );
};
