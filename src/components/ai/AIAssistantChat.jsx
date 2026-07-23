import { useState } from "react";
import { HiSearch, HiSparkles } from "react-icons/hi";

const AIAssistantChat = ({ 
  value, 
  onChange, 
  onGenerate,
  placeholder = "Describe your dream design...",
  className = "",
}) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "assistant",
      content: "Hello! I'm your AI design assistant. I can help you create the perfect blouse design. Describe what you're looking for, or upload a photo of your fabric for personalized recommendations!"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const suggestions = [
    "Simple blouse for daily wear",
    "Bridal blouse with heavy work",
    "Modern office wear blouse",
    "Party wear with backless design",
  ];

  const handleSend = () => {
    if (!value.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, {
      id: Date.now(),
      type: "user",
      content: value
    }]);
    
    setIsTyping(true);
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: "assistant",
        content: "Based on your request, I've created personalized design recommendations! Here are 3 beautiful designs that would work perfectly for you:"
      }]);
      setIsTyping(false);
      onGenerate();
    }, 1500);
    
    onChange({ target: { value: "" } });
  };

  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[500px] ${className}`}>
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-100 flex items-center gap-3">
        <div className="w-10 h-10 bg-[#F3E8FF] rounded-full flex items-center justify-center flex-shrink-0">
          <HiSparkles className="text-[#7C3AED] text-xl" />
        </div>
        <div>
          <h3 className="font-semibold text-[#222] text-lg">AI Assistant</h3>
          <p className="text-xs text-gray-400">Powered by SilaiConnect AI</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-2xl ${
                message.type === 'user'
                  ? 'bg-[#7C3AED] text-white rounded-br-none'
                  : 'bg-[#F3E8FF] text-[#222] rounded-bl-none'
              }`}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-[#F3E8FF] p-3 rounded-2xl rounded-bl-none">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-[#7C3AED] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-[#7C3AED] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-[#7C3AED] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}

        {/* Suggestions */}
        {messages.length === 1 && (
          <div className="mt-2">
            <p className="text-sm text-gray-500 mb-2">Try these:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => {
                    onChange({ target: { value: suggestion } });
                    setTimeout(handleSend, 100);
                  }}
                  className="text-xs bg-[#F3E8FF] text-[#7C3AED] px-3 py-1.5 rounded-full hover:bg-[#EAD7FF] transition whitespace-nowrap"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full h-12 rounded-full bg-[#EFF1F4] border-none outline-none pl-12 pr-4 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#7C3AED] transition"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!value.trim()}
            className="px-6 py-2.5 bg-[#7C3AED] text-white rounded-full font-medium hover:bg-[#6D28D9] transition disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantChat;