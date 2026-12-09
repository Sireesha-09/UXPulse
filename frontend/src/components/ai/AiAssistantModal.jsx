import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Send, X, Bot, User, RefreshCw, Lightbulb, Code, ShieldCheck } from 'lucide-react';
import { api } from '../../services/api';

export const AiAssistantModal = ({ isOpen, onClose, app }) => {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: app 
        ? `Hi! I am your UXPulse AI Assistant. I have analyzed **${app.appName}** (${app.category}). How can I assist with visual contrast, clutter reduction, or UX accessibility guidelines today?`
        : 'Hi! I am your UXPulse AI Assistant. Ask me anything about UX design heuristics, WCAG accessibility, visual hierarchy, or dashboard layouts!',
      quickActions: ['Check WCAG Contrast', 'Reduce Visual Clutter', 'Explain Evaluation Scores', 'Get Card CSS Snippet']
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg = { sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await api.post('/api/ai/chat', {
        appId: app?._id,
        question: query
      });

      if (response.success) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: response.answer,
            quickActions: response.quickActions || []
          }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: 'ai', text: 'Apologies, I encountered an issue retrieving AI insights. Please try again.' }
        ]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: `Error: ${err.message || 'Failed to communicate with AI Assistant.'}` }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col h-[600px] max-h-[90vh] overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                UXPulse AI Assistant
                <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-medium">Interactive</span>
              </h3>
              <p className="text-xs text-slate-400">
                {app ? `Context: ${app.appName}` : 'UX Heuristics & Visual Guidance'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div
                className={`p-2 rounded-xl text-xs flex-shrink-0 ${
                  msg.sender === 'user'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-800 text-purple-400 border border-purple-500/20'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-purple-600/90 text-white rounded-tr-none'
                    : 'bg-slate-800/80 border border-slate-700/60 text-slate-200 rounded-tl-none'
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {/* Quick actions chips */}
                {msg.quickActions && msg.quickActions.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-slate-700/40">
                    {msg.quickActions.map((action, aIdx) => (
                      <button
                        key={aIdx}
                        onClick={() => handleSendMessage(action)}
                        className="text-xs px-2.5 py-1 rounded-full bg-slate-900/80 hover:bg-purple-950/60 border border-purple-500/30 text-purple-300 hover:text-purple-200 transition-all"
                      >
                        ⚡ {action}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-xl bg-slate-800 text-purple-400 border border-purple-500/20">
                <Bot className="w-4 h-4 animate-pulse" />
              </div>
              <div className="bg-slate-800/80 border border-slate-700/60 text-slate-400 rounded-2xl rounded-tl-none p-4 text-xs flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin text-purple-400" />
                Analyzing UX dataset & heuristics...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Footer / Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/90">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AI about WCAG contrast, clutter density, card styling..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500/60 transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white transition-all shadow-md shadow-purple-600/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
