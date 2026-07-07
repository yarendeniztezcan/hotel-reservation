"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "bot";
  content: string;
  intent?: string;
  isError?: boolean;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hello! I'm your AI concierge. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(scrollToBottom, [messages]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      
      if (!res.ok) throw new Error("API hatası oluştu.");
      
      const data = await res.json();

      const botMsg: Message = {
        role: "bot",
        content: data.response,
        intent: data.intent,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      setMessages((prev) => [
        ...prev, 
        { role: "bot", content: "I'm having trouble connecting to the server. Please try again later.", isError: true }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickActions = [
    { label: "Check Availability", action: "I want to check room availability" },
    { label: "View Suites", action: "Show me your suite options" },
    { label: "Pricing", action: "What are your rates?" },
    { label: "Amenities", action: "What amenities do you offer?" },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-navy-900 rounded-full shadow-2xl flex items-center justify-center text-white hover:bg-navy-800 transition"
      >
        {isOpen ? "✕" : "🤖"}
      </button>

      {isOpen && (
        <div className="absolute bottom-16 right-0 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border flex flex-col overflow-hidden">
          <div className="bg-navy-900 p-4 flex items-center space-x-3">
            <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center">🤖</div>
            <div>
              <h4 className="text-white font-medium">Grand Concierge AI</h4>
              <p className="text-green-400 text-xs">● Online</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-navy-900 text-white rounded-tr-none"
                      : msg.isError 
                      ? "bg-red-50 text-red-700 border border-red-100 rounded-tl-none"
                      : "bg-white border shadow-sm rounded-tl-none"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  {msg.intent && (
                    <span className="text-[10px] text-gray-400 mt-1 block">Intent: {msg.intent}</span>
                  )}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border p-3 rounded-2xl rounded-tl-none">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-white border-t">
            <div className="flex flex-wrap gap-2 mb-3">
              {quickActions.map((qa) => (
                <button
                  key={qa.label}
                  onClick={() => sendMessage(qa.action)}
                  className="px-3 py-1 bg-gold-50 text-gold-700 rounded-full text-xs hover:bg-gold-100"
                >
                  {qa.label}
                </button>
              ))}
            </div>
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 rounded-full border text-sm"
              />
              <button
                onClick={() => sendMessage(input)}
                className="w-10 h-10 bg-navy-900 rounded-full flex items-center justify-center text-white"
              >
                ➤
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}