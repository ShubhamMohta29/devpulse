import { useState, useRef, useEffect } from 'react';
import { api } from '../api/client';
import type { QueryRequest } from '../api/client';
import { Send, Bot, User, Cpu } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  latency_ms?: number;
}

interface ChatProps {
  initialContext?: string;
  onContextConsumed?: () => void;
}

const Chat = ({ initialContext, onContextConsumed }: ChatProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'agent',
      content: 'System Initialized. I am DevPulse, your Engineering Health Intelligence AI. How can I assist you?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | undefined>(undefined);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialContext) {
      setInput(initialContext);
      onContextConsumed?.();
    }
  }, [initialContext]);

  useEffect(() => {
    resizeTextarea();
  }, [input]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const resizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const req: QueryRequest = {
        question: userMessage.content,
        session_id: sessionId,
      };

      const response = await api.query(req);
      
      if (response.session_id) {
        setSessionId(response.session_id);
      }

      const agentMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: response.answer,
        latency_ms: response.latency_ms,
      };

      setMessages((prev) => [...prev, agentMessage]);
    } catch (error) {
      console.error('Error querying agent:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'agent',
        content: 'Error: Could not establish connection to the backend neural network.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', animation: 'fadeIn 0.5s ease' }}>
      <div className="dashboard-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h2 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Cpu size={32} style={{ color: 'var(--color-accent)' }} />
            Agent Terminal
          </h2>
          <p style={{ color: 'var(--color-muted)', marginTop: '0.5rem', fontSize: '1.1rem' }}>
            Natural language queries over your engineering data.
          </p>
        </div>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-bubble-wrapper ${msg.role === 'user' ? 'user' : ''}`}>
              <div className={`avatar ${msg.role === 'user' ? 'avatar-user' : 'avatar-agent'}`}>
                {msg.role === 'user' ? <User size={20} /> : <Bot size={20} />}
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                <div className={`bubble ${msg.role === 'user' ? 'bubble-user' : 'bubble-agent'}`}>
                  {msg.role === 'user' ? (
                    <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                  ) : (
                    <div className="prose">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
                {msg.latency_ms && (
                  <span style={{ fontSize: '0.7rem', color: 'var(--color-muted)', marginTop: '0.5rem', fontFamily: 'var(--font-mono)' }}>
                    RESP_TIME: {msg.latency_ms}ms
                  </span>
                )}
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="chat-bubble-wrapper">
              <div className="avatar avatar-agent">
                <Bot size={20} />
              </div>
              <div className="bubble bubble-agent" style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '150px' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <div className="sync-dot spin" style={{ color: 'var(--color-accent)' }}></div>
                  <div className="sync-dot spin" style={{ color: 'var(--color-accent)', animationDelay: '0.2s' }}></div>
                  <div className="sync-dot spin" style={{ color: 'var(--color-accent)', animationDelay: '0.4s' }}></div>
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-muted)', fontFamily: 'var(--font-mono)' }}>PROCESSING...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <form onSubmit={handleSubmit} className="chat-form">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e as any);
                }
              }}
              placeholder="Ask about PRs, velocity, Jira tickets..."
              className="chat-input"
              rows={1}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="btn-cyber"
              style={{ padding: '0 1.25rem' }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;
