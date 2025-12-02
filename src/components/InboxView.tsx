'use client';

import { useState, useEffect } from 'react';
import { Application, JobPosting, StudentProfile, Message } from '@/types';
import { getApplicationMessages, sendMessage } from '@/lib/firebaseOperations';

interface InboxViewProps {
  applications: Application[];
  jobs: JobPosting[];
  student: StudentProfile;
}

export default function InboxView({
  applications,
  jobs,
  student,
}: InboxViewProps) {
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [messageText, setMessageText] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedApp = selectedAppId ? applications.find((a) => a.id === selectedAppId) : null;
  const selectedJob = selectedApp ? jobs.find((j) => j.id === selectedApp.jobId) : null;

  useEffect(() => {
    if (selectedAppId) {
      loadMessages();
    }
  }, [selectedAppId]);

  const loadMessages = async () => {
    if (!selectedAppId) return;
    try {
      const msgs = await getApplicationMessages(selectedAppId);
      setMessages(msgs);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !selectedAppId) return;

    setLoading(true);
    try {
      await sendMessage({
        applicationId: selectedAppId,
        senderId: student.email,
        senderRole: 'student',
        content: messageText,
      });
      setMessageText('');
      await loadMessages();
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setLoading(false);
    }
  };

  if (applications.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No conversations yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px]">
      {/* Conversations List */}
      <div className="bg-white rounded-lg shadow overflow-y-auto">
        <div className="p-4 border-b">
          <h2 className="font-bold text-gray-900">Conversations</h2>
        </div>
        <div className="divide-y">
          {applications.map((app) => {
            const job = jobs.find((j) => j.id === app.jobId);
            if (!job) return null;

            return (
              <button
                key={app.id}
                onClick={() => setSelectedAppId(app.id)}
                className={`w-full text-left p-4 hover:bg-gray-50 transition ${
                  selectedAppId === app.id ? 'bg-blue-50' : ''
                }`}
              >
                <p className="font-semibold text-sm text-gray-900">{job.title}</p>
                <p className="text-xs text-gray-600">{job.company}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages View */}
      <div className="md:col-span-2 bg-white rounded-lg shadow flex flex-col">
        {selectedAppId ? (
          <>
            <div className="p-4 border-b">
              <h2 className="font-bold text-gray-900">{selectedJob?.title}</h2>
              <p className="text-sm text-gray-600">{selectedJob?.company}</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No messages yet. Start a conversation!</p>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.senderRole === 'student' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.senderRole === 'student'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <p className={`text-xs mt-1 ${msg.senderRole === 'student' ? 'text-blue-100' : 'text-gray-600'}`}>
                        {new Date(msg.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button
                type="submit"
                disabled={loading || !messageText.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-600">
            Select a conversation to chat
          </div>
        )}
      </div>
    </div>
  );
}
