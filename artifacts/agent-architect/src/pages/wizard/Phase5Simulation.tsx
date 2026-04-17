import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Send, User, AlertTriangle, CheckCircle2, ChevronRight } from "lucide-react";
import { useSimulateConversation } from "@workspace/api-client-react";

interface Props {
  agentId: string;
  onNext: () => void;
}

type Message = {
  id: string;
  role: 'user' | 'agent';
  content: string;
  meta?: { confidence: number; shouldEscalate: boolean; escalationReason?: string };
};

const PERSONAS = [
  { id: "new_user", label: "New User Exploring", msg: "Hi, I just found your website. What exactly do you do?" },
  { id: "frustrated", label: "Frustrated Customer", msg: "I've been trying to get this to work for hours and it keeps failing!" },
  { id: "pricing", label: "Pricing Inquiry", msg: "Do you have enterprise plans available for large teams?" }
];

export function Phase5Simulation({ agentId, onNext }: Props) {
  const [activePersona, setActivePersona] = useState(PERSONAS[0]);
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'agent', content: "Hello! I'm ready to be tested. Pick a persona on the left or type a message to start." }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { mutate: simulate, isPending } = useSimulateConversation();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");

    simulate({ id: agentId, data: { persona: activePersona.label, message: text } }, {
      onSuccess: (res) => {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'agent',
          content: res.response,
          meta: {
            confidence: res.confidence,
            shouldEscalate: res.shouldEscalate,
            escalationReason: res.escalationReason
          }
        }]);
      },
      onError: () => {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: 'agent',
          content: "Sorry, I encountered an error during simulation."
        }]);
      }
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-6xl mx-auto h-[80vh] flex flex-col"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Agent Simulation</h2>
        <p className="text-gray-600">Test your agent's responses before deployment.</p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-6 min-h-0">
        {/* Left Panel: Personas */}
        <GlassCard className="col-span-1 flex flex-col gap-4 p-4 overflow-y-auto custom-scrollbar bg-white">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Test Personas</h3>
          {PERSONAS.map(p => (
            <button
              key={p.id}
              onClick={() => {
                setActivePersona(p);
                setMessages([{ id: Date.now().toString(), role: 'agent', content: `Persona changed to: ${p.label}. Ready to test.` }]);
              }}
              className={`p-4 rounded-xl text-left transition-all border ${
                activePersona.id === p.id 
                  ? "bg-primary/5 border-primary/30 text-gray-900 shadow-sm" 
                  : "bg-gray-50 border-gray-100 text-gray-600 hover:bg-gray-100"
              }`}
            >
              <div className="font-medium mb-1">{p.label}</div>
              <div className="text-xs opacity-70 line-clamp-2">"{p.msg}"</div>
            </button>
          ))}
          
          <div className="mt-auto pt-6">
            <GlowingButton variant="accent" className="w-full" onClick={onNext}>
              Deploy Agent
              <ChevronRight className="w-4 h-4" />
            </GlowingButton>
          </div>
        </GlassCard>

        {/* Right Panel: Chat */}
        <GlassCard className="col-span-3 flex flex-col p-0 overflow-hidden relative border-gray-200 bg-white">
          {/* Header */}
          <div className="p-4 border-b border-gray-100 bg-gray-50/80 flex justify-between items-center z-10 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent p-0.5">
                <img src={`${import.meta.env.BASE_URL}images/avatar-bot.png`} alt="Bot" className="w-full h-full object-cover rounded-full bg-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Support Agent <span className="text-xs px-2 py-0.5 ml-2 bg-accent/10 text-accent rounded-full border border-accent/20">v1.0</span></h3>
                <p className="text-xs text-gray-500">Testing mode • {activePersona.label}</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-white">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                >
                  <div className={`p-4 rounded-2xl ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white rounded-br-sm' 
                      : 'bg-gray-100 text-gray-800 border border-gray-200 rounded-bl-sm'
                  }`}>
                    {msg.content}
                  </div>
                  
                  {msg.meta && (
                    <div className="mt-2 flex gap-2 text-xs">
                      <span className="px-2 py-1 rounded bg-gray-50 text-gray-500 flex items-center gap-1 border border-gray-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        {(msg.meta.confidence * 100).toFixed(0)}% Confidence
                      </span>
                      {msg.meta.shouldEscalate && (
                        <span className="px-2 py-1 rounded bg-rose-50 text-rose-600 flex items-center gap-1 border border-rose-200">
                          <AlertTriangle className="w-3 h-3" />
                          Escalated: {msg.meta.escalationReason}
                        </span>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
              
              {isPending && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start mr-auto max-w-[80%]">
                  <div className="p-4 rounded-2xl bg-gray-100 border border-gray-200 rounded-bl-sm flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:0.2s]" />
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input */}
          <div className="p-4 bg-gray-50/80 border-t border-gray-100 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleSend(activePersona.msg)}
                className="p-3 text-gray-500 hover:text-gray-900 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition-colors shadow-sm"
                title="Send test message"
              >
                <User className="w-5 h-5" />
              </button>
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend(input)}
                placeholder="Type a message..."
                className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm"
              />
              <button 
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isPending}
                className="p-3 bg-primary text-white rounded-xl hover:bg-primary/90 disabled:opacity-50 transition-colors shadow-sm"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}