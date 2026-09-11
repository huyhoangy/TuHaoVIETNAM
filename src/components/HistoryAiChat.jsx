import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, X, Sparkles, MessageSquare, RotateCcw, 
  ChevronDown, User, Shield, HelpCircle, Loader2, Maximize2, Minimize2
} from 'lucide-react';
import { searchAllHistory } from '../utils/searchEngine';

export default function HistoryAiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome-msg',
      sender: 'ai',
      text: 'Kính chào quý bạn hữu! Ta là **Sử Gia Đại Việt AI**, người gìn giữ và kể lại thiên hùng ca 4.000 năm dựng nước và giữ nước của dân tộc Việt Nam. Hãy hỏi ta về bất kỳ vị anh hùng, trận đánh, triều đại hay di sản văn hóa nào!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const quickPrompts = [
    "Kể về đại thắng Bạch Đằng năm 938 của Ngô Quyền",
    "Tài thao lược hành quân thần tốc của vua Quang Trung?",
    "Ý nghĩa của bài thơ thần Nam Quốc Sơn Hà?",
    "18 đời Hùng Vương trị vì đất nước thế nào?",
    "Chiến dịch Điện Biên Phủ 1954 diễn ra ra sao?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const handleOpenQuery = (e) => {
      const query = e.detail?.query;
      if (query) {
        setIsOpen(true);
        handleSendMessage(query);
      }
    };

    window.addEventListener('OPEN_AI_CHAT_WITH_QUERY', handleOpenQuery);
    return () => window.removeEventListener('OPEN_AI_CHAT_WITH_QUERY', handleOpenQuery);
  }, []);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (textToSend) => {
    const question = (textToSend || inputValue).trim();
    if (!question || isLoading) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // 1. Gửi câu hỏi đến Backend Java Spring Boot (kết nối Google Gemini 3.6 Flash)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s timeout để AI tạo câu trả lời chuyên sâu

      const response = await fetch('http://localhost:8080/api/v1/ai/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ question }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const data = await response.json();
        const aiAnswer = data.answer || data.text || "Sử gia đã tiếp nhận câu hỏi của bạn.";

        setMessages(prev => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            sender: 'ai',
            text: aiAnswer,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        throw new Error(`Máy chủ trả về mã trạng thái: ${response.status}`);
      }
    } catch (err) {
      console.warn("Backend request timed out or failed:", err);

      // 2. Dự phòng thông minh nếu không kết nối được backend
      const localSearchResults = searchAllHistory(question);
      let fallbackAnswer = "";

      // Chỉ hiển thị fallback khi độ tương đồng cao (tránh trả lời nhầm nhân vật)
      const topHero = localSearchResults.heroes.length > 0 ? localSearchResults.heroes[0] : null;
      const topBattle = localSearchResults.battles.length > 0 ? localSearchResults.battles[0] : null;

      if (topHero && topHero._score >= 100) {
        fallbackAnswer = `**${topHero.name} (${topHero.title})** - *${topHero.era}*:\n\n` +
          `• **Chiến tích lẫy lừng:** ${topHero.feats}\n` +
          `• **Khí tài & Phong cách:** ${topHero.weapon}\n` +
          (topHero.quote ? `• **Lời thề bất hủ:** "${topHero.quote}"\n\n` : '\n') +
          `${topHero.longDesc || topHero.desc || ''}`;
      } else if (topBattle && topBattle._score >= 100) {
        fallbackAnswer = `**Trận ${topBattle.name} (${topBattle.period})**:\n\n` +
          `• **Thống lĩnh:** ${topBattle.commander}\n` +
          `• **Chiến thuật đột phá:** ${topBattle.tactic}\n` +
          `• **Kết quả & Ý nghĩa:** ${topBattle.result}\n\n` +
          `${topBattle.description}`;
      } else {
        fallbackAnswer = `Chào bạn hữu! Về câu hỏi **"${question}"**:\n\n` +
          `Sử Gia AI đang kết nối dữ liệu máy chủ. Hãy đảm bảo Backend Java (\`http://localhost:8080\`) đang chạy để AI giải đáp chính xác và chi tiết nhất nhé!\n\n` +
          `*Mẹo: Bạn có thể đặt câu hỏi về bất kỳ giai đoạn nào: Trạng Quỳnh, Vua Hùng, Hai Bà Trưng, Ngô Quyền, Lý Thường Kiệt, Trần Hưng Đạo, Quang Trung, Bác Hồ...*`;
      }

      setMessages(prev => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: fallbackAnswer,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: 'welcome-msg-reset',
        sender: 'ai',
        text: 'Cuộc đàm đạo mới đã bắt đầu! Mời bạn hữu đặt câu hỏi về lịch sử Việt Nam thiêng liêng.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const formatAiMessage = (text) => {
    const paragraphs = text.split('\n');
    return paragraphs.map((p, idx) => {
      const trimmed = p.trim();
      if (!trimmed) return <div key={idx} className="msg-space" />;

      if (trimmed.startsWith('•') || trimmed.startsWith('-') || trimmed.startsWith('–')) {
        const itemContent = trimmed.replace(/^[•\-–]\s*/, '');
        return (
          <div key={idx} className="msg-bullet-line">
            <span className="msg-bullet-dot">❖</span>
            <span>{renderFormattedText(itemContent)}</span>
          </div>
        );
      }

      return (
        <p key={idx} className="msg-paragraph">
          {renderFormattedText(trimmed)}
        </p>
      );
    });
  };

  const renderFormattedText = (raw) => {
    // Simple inline bolding & italic formatting
    const parts = raw.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-gold-300">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**')) {
        return <em key={i} className="text-gold-200">{part.slice(1, -1)}</em>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={i} className="msg-inline-code">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="ai-chat-trigger-wrap">
        {!isOpen && (
          <div className="ai-chat-pulse-ring" />
        )}
        <button
          className={`ai-chat-floating-btn ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Mở Trợ lý Sử Gia Đại Việt AI"
          title="Trò chuyện với Sử Gia Đại Việt AI"
        >
          <div className="ai-btn-icon-wrapper">
            <svg viewBox="0 0 40 40" width="28" height="28" className="ai-drum-icon animate-spin-very-slow">
              <circle cx="20" cy="20" r="18" fill="#7f1d1d" stroke="#f59e0b" strokeWidth="2" />
              <polygon points="20,4 23,16 20,20 17,16" fill="#fcd34d" />
              <polygon points="20,36 23,24 20,20 17,24" fill="#fcd34d" />
              <polygon points="4,20 16,17 20,20 16,23" fill="#fcd34d" />
              <polygon points="36,20 24,17 20,20 24,23" fill="#fcd34d" />
              <circle cx="20" cy="20" r="4" fill="#f59e0b" />
            </svg>
          </div>
          <span className="ai-btn-label desktop-only">Sử Gia AI</span>
          <span className="ai-online-dot">●</span>
        </button>
      </div>

      {/* Floating Chat Window Modal */}
      {isOpen && (
        <div className={`ai-chat-window glass-panel ${isExpanded ? 'expanded' : ''}`}>
          {/* Chat Header */}
          <div className="ai-chat-header">
            <div className="ai-header-info">
              <div className="ai-avatar-badge">
                <Bot size={20} className="text-gold" />
              </div>
              <div className="ai-header-titles">
                <h3 className="ai-header-name">
                  <span className="text-gold-gradient">Sử Gia Đại Việt AI</span>
                </h3>
                <span className="ai-status-indicator">
                  <span className="online-green-dot">●</span> Trực tuyến • Tinh thông Sử Việt
                </span>
              </div>
            </div>

            <div className="ai-header-actions">
              <button 
                className="ai-action-icon-btn" 
                onClick={handleClearHistory} 
                title="Làm mới cuộc trò chuyện"
                aria-label="Xóa lịch sử"
              >
                <RotateCcw size={15} />
              </button>
              <button 
                className="ai-action-icon-btn desktop-only" 
                onClick={() => setIsExpanded(!isExpanded)} 
                title={isExpanded ? "Thu nhỏ" : "Mở rộng khung chat"}
                aria-label="Mở rộng"
              >
                {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
              </button>
              <button 
                className="ai-action-icon-btn close-btn" 
                onClick={() => setIsOpen(false)} 
                title="Đóng khung chat"
                aria-label="Đóng"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="ai-chat-messages-body">
            {messages.map((msg) => {
              const isAi = msg.sender === 'ai';
              return (
                <div key={msg.id} className={`ai-message-row ${isAi ? 'msg-ai' : 'msg-user'}`}>
                  {isAi && (
                    <div className="ai-msg-avatar">
                      <Bot size={15} className="text-gold" />
                    </div>
                  )}

                  <div className="ai-msg-bubble glass-card">
                    <div className="ai-msg-content">
                      {isAi ? formatAiMessage(msg.text) : <p className="msg-user-text">{msg.text}</p>}
                    </div>
                    <span className="ai-msg-time">{msg.timestamp}</span>
                  </div>

                  {!isAi && (
                    <div className="user-msg-avatar">
                      <User size={15} className="text-gold-300" />
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="ai-message-row msg-ai">
                <div className="ai-msg-avatar">
                  <Bot size={15} className="text-gold" />
                </div>
                <div className="ai-msg-bubble glass-card loading-bubble">
                  <div className="ai-thinking-indicator">
                    <span className="dot dot-1">●</span>
                    <span className="dot dot-2">●</span>
                    <span className="dot dot-3">●</span>
                    <span className="thinking-text">Sử Gia đang tra cứu điển tích...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Suggestions */}
          <div className="ai-quick-prompts-bar">
            <div className="quick-prompts-label">
              <Sparkles size={12} className="text-gold" /> Gợi ý đàm đạo:
            </div>
            <div className="quick-prompts-scroll">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  className="quick-prompt-btn"
                  onClick={() => handleSendMessage(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input Bar */}
          <div className="ai-chat-input-wrapper">
            <textarea
              ref={inputRef}
              rows={1}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Hỏi Sử gia về bất kỳ sự kiện, danh tướng, triều đại nào..."
              className="ai-chat-textarea"
              disabled={isLoading}
            />
            <button
              className={`ai-chat-send-btn ${inputValue.trim() && !isLoading ? 'active' : ''}`}
              onClick={() => handleSendMessage()}
              disabled={!inputValue.trim() || isLoading}
              aria-label="Gửi câu hỏi"
            >
              {isLoading ? (
                <Loader2 size={18} className="animate-spin text-gold" />
              ) : (
                <Send size={17} />
              )}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
