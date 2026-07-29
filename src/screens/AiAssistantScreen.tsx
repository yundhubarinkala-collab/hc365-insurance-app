import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  ShieldCheck,
  FileSpreadsheet,
  HelpCircle,
  Zap,
} from 'lucide-react';
import { ScreenRoute, ChatMessage } from '../types';
import { DUMMY_AI_RESPONSES } from '../data/dummyData';

interface AiAssistantProps {
  onNavigate: (route: ScreenRoute) => void;
  isDarkMode: boolean;
}

export const AiAssistantScreen: React.FC<AiAssistantProps> = ({ onNavigate, isDarkMode }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Hello Yundhu! I am HC365 AI Assistant. How can I help you today? You can ask me about claim status, policy renewals, 80D tax certificates, or finding cashless hospitals.',
      timestamp: 'Just now',
      suggestions: ['Check my claim status', 'When is my next renewal due?', 'Download 80D tax certificate', 'Find cashless hospital nearby'],
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // AI response simulation
    setTimeout(() => {
      const lower = query.toLowerCase();
      let reply = DUMMY_AI_RESPONSES['default'];

      if (lower.includes('claim')) reply = DUMMY_AI_RESPONSES['claim status'];
      else if (lower.includes('renew') || lower.includes('due')) reply = DUMMY_AI_RESPONSES['renew policy'];
      else if (lower.includes('tax') || lower.includes('80d')) reply = DUMMY_AI_RESPONSES['tax certificate'];
      else if (lower.includes('hospital') || lower.includes('cashless')) reply = DUMMY_AI_RESPONSES['cashless hospital'];

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: reply,
        timestamp: 'Just now',
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 600);
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto h-[calc(100vh-6rem)] flex flex-col justify-between pb-24">
      {/* Top Banner */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-600 text-white flex items-center justify-between mb-4 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-amber-300 animate-spin" />
          </div>
          <div>
            <h2 className="text-base font-bold">HC365 AI Medical & Policy Copilot</h2>
            <p className="text-[11px] text-purple-200">24x7 Instant Insurance Guidance</p>
          </div>
        </div>
        <span className="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-200 text-xs font-bold border border-emerald-300/30">
          Online
        </span>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 px-2 custom-scrollbar">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 font-bold text-xs ${
                m.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gradient-to-tr from-purple-600 to-indigo-600 text-white'
              }`}
            >
              {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-[80%] space-y-2`}>
              <div
                className={`p-4 rounded-[20px] text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : isDarkMode
                    ? 'bg-slate-800 text-slate-100 border border-slate-700 rounded-tl-none'
                    : 'bg-white text-slate-800 border border-slate-100 shadow-sm rounded-tl-none'
                }`}
              >
                {m.text}
              </div>

              {m.suggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {m.suggestions.map((sug, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(sug)}
                      className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-[11px] font-bold hover:bg-purple-100 transition-colors"
                    >
                      💡 {sug}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Chat Input */}
      <div className="mt-4 pt-2">
        <div className={`flex items-center gap-2 p-2 rounded-[24px] border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200 shadow-lg'}`}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI about policies, claims, or health benefits..."
            className="flex-1 bg-transparent px-4 py-2 text-xs outline-none text-slate-900 dark:text-white"
          />
          <button
            onClick={() => handleSend()}
            className="w-10 h-10 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 text-white flex items-center justify-center hover:opacity-90 transition-opacity"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
