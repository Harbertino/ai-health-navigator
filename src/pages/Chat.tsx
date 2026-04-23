import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, AlertTriangle, ArrowLeft, RefreshCcw, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  isEmergency?: boolean;
}

const EMERGENCY_KEYWORDS = ["chest pain", "breathing", "bleeding", "unconscious", "seizure", "stroke", "heart attack"];

const ChatPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content: "Hello! I'm your health guidance assistant. What symptoms are you experiencing today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // AI Logic
    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      const isEmergency = EMERGENCY_KEYWORDS.some(kw => lowerInput.includes(kw));

      let response = "";
      if (isEmergency) {
        response = "URGENT WARNING: Your symptoms may indicate a medical emergency. Please call emergency services (911 or your local equivalent) or go to the nearest hospital immediately. Do not attempt to treat these symptoms yourself.";
      } else {
        response = `I understand you're feeling ${input}. To help me guide you better, have you noticed any other symptoms like a fever, cough, or fatigue? Also, how long has this been occurring? (Note: I cannot provide a diagnosis. Please consult a doctor for official advice.)`;
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: response,
        isEmergency
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleReset = () => {
    setMessages([
      {
        id: "1",
        type: "ai",
        content: "Hello! I'm your health guidance assistant. What symptoms are you experiencing today?"
      }
    ]);
    toast.success("Chat history cleared");
  };

  return (
    <div className="flex flex-col h-[80vh]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-slate-900">Symptom Check</h2>
        <button 
          onClick={handleReset}
          className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
          title="Reset Chat"
        >
          <RefreshCcw size={18} />
        </button>
      </div>

      {/* Chat History */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-4 pb-4 px-1"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.type === "user"
                    ? "bg-blue-600 text-white rounded-tr-none"
                    : msg.isEmergency 
                      ? "bg-red-50 text-red-700 border border-red-100 rounded-tl-none font-semibold"
                      : "bg-white border border-slate-100 text-slate-800 rounded-tl-none"
                }`}
              >
                {msg.isEmergency && (
                  <div className="flex items-center gap-2 mb-2 text-red-600">
                    <AlertTriangle size={16} />
                    <span className="uppercase text-[10px] font-black tracking-widest">Emergency Alert</span>
                  </div>
                )}
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-slate-100 px-4 py-3 rounded-2xl rounded-tl-none">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Chat Input */}
      <div className="pt-4 border-t border-slate-100 bg-white">
        <div className="flex gap-2">
          <Input
            placeholder="Describe your symptoms..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            className="rounded-xl h-12 border-slate-200 focus-visible:ring-blue-500"
          />
          <Button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="h-12 w-12 rounded-xl bg-blue-600 hover:bg-blue-700 p-0 shrink-0 shadow-md shadow-blue-100"
          >
            <Send size={18} />
          </Button>
        </div>
        <p className="text-[10px] text-center text-slate-400 mt-3 flex items-center justify-center gap-1">
          <Info size={10} /> AI guidance. Not a diagnosis.
        </p>
      </div>
    </div>
  );
};

export default ChatPage;