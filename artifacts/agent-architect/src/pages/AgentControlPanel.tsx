import React, { useState } from "react";
import { useParams, Link } from "wouter";
import { useGetAgent } from "@workspace/api-client-react";
import {
  Play,
  History,
  BarChart3,
  Database,
  Zap,
  Rocket,
  Settings,
  ChevronDown,
  MessageSquare,
  Bot,
  User,
  Mic,
  Send,
  Filter,
  RefreshCw,
  Calendar,
  Copy,
  ArrowLeft,
  Check,
  Globe,
  FileText,
  MessageCircle,
  Slack,
  Mail,
  CheckCircle2,
  UploadCloud,
  Trash,
  Sparkles,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- Sub-components for Main Content Views ---

const PlaygroundView = () => {
  const [messages, setMessages] = useState([
    { role: "agent", content: "Hi! What can I help you with?", time: "10:00 AM", confidence: null },
    { role: "user", content: "who are you?", time: "10:01 AM", confidence: null },
    { 
      role: "agent", 
      content: "I am an AI customer support agent. Here is what I can help you with:\n• Answering product questions\n• Troubleshooting issues\n• Providing onboarding guidance\n• Account management", 
      time: "10:01 AM", 
      confidence: "0.660" 
    }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), confidence: null }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { role: "agent", content: "I'm a mock agent in this preview. I can't actually respond to that right now, but imagine a great response here!", time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), confidence: "0.999" }]);
    }, 1000);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] min-h-[600px] border border-gray-200 rounded-xl bg-white overflow-hidden shadow-sm">
      {/* Left Panel - Chat Logs */}
      <div className="w-2/5 border-r border-gray-200 flex flex-col bg-gray-50/30">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
          <h2 className="font-semibold text-gray-900">Recent Sessions</h2>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-md text-gray-500"><Filter className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-gray-100 rounded-md text-gray-500"><RefreshCw className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className={cn("p-3 rounded-lg border cursor-pointer transition-colors", i === 1 ? "bg-white border-gray-300 shadow-sm" : "bg-transparent border-transparent hover:bg-white hover:border-gray-200")}>
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs text-gray-900 font-medium">Session {1042 + i}</span>
                <span className="text-[10px] text-gray-400">3 days ago</span>
              </div>
              <p className="text-sm text-gray-500 truncate">User: I need help with my account billing...</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel - Playground */}
      <div className="w-3/5 flex flex-col bg-white">
        <div className="border-b border-gray-200">
          <div className="px-6 py-4 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Console</h2>
          </div>
          <div className="flex px-6 gap-6">
            <button className="py-2 text-sm font-medium text-gray-900 border-b-2 border-gray-900">Chat</button>
            <button className="py-2 text-sm font-medium text-gray-500 hover:text-gray-700">Details</button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, idx) => (
            <div key={idx} className={cn("flex max-w-[85%]", msg.role === 'user' ? "ml-auto" : "")}>
              {msg.role === 'agent' && (
                <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mr-3 flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4 text-gray-600" />
                </div>
              )}
              <div className="flex flex-col w-full">
                <div className={cn(
                  "p-4 rounded-2xl text-sm whitespace-pre-wrap leading-relaxed",
                  msg.role === 'user' 
                    ? "bg-secondary text-white rounded-tr-sm" 
                    : "bg-gray-100 text-gray-900 rounded-tl-sm"
                )}>
                  {msg.content}
                </div>
                {msg.role === 'agent' && msg.confidence && (
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                    <span className="bg-gray-50 px-2 py-1 rounded border border-gray-200 font-medium">Score: {msg.confidence}</span>
                    <span>{msg.time}</span>
                    <button className="text-gray-500 hover:text-gray-900 font-medium">Revise answer</button>
                  </div>
                )}
                {msg.role === 'user' && (
                  <div className="mt-1 text-xs text-gray-400 text-right">{msg.time}</div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-white border-t border-gray-100">
          <div className="relative flex items-center bg-white border border-gray-300 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-gray-200 focus-within:border-gray-400 transition-all">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Message your agent..."
              className="flex-1 bg-transparent py-3.5 px-4 outline-none text-sm text-gray-900 placeholder:text-gray-400"
            />
            <div className="flex items-center pr-2 gap-1">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
                <Mic className="w-4 h-4" />
              </button>
              <button 
                onClick={handleSend}
                className={cn("p-2 rounded-lg transition-colors", input.trim() ? "bg-primary text-white hover:opacity-90" : "bg-gray-100 text-gray-400 cursor-not-allowed")}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChatLogsView = () => (
  <div className="space-y-6 max-w-5xl">
    <h2 className="font-semibold text-2xl text-gray-900">Conversations</h2>
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-200 bg-gray-50/50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
        <div className="col-span-8">Conversation</div>
        <div className="col-span-2">Date</div>
        <div className="col-span-2 text-right">Messages</div>
      </div>
      <div className="divide-y divide-gray-100">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-gray-50 transition-colors cursor-pointer group">
            <div className="col-span-8 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 flex-shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="truncate text-sm text-gray-900 font-medium group-hover:text-gray-700">I'm having trouble connecting my account to the new dashboard...</div>
            </div>
            <div className="col-span-2 text-sm text-gray-500">{i * 2} days ago</div>
            <div className="col-span-2 text-right text-sm text-gray-500 font-medium">{i * 3 + 2}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);


const AnalyticsChatsView = () => (
  <div className="space-y-6 max-w-6xl">
    <div>
      <h2 className="font-semibold text-2xl text-gray-900">Insights</h2>
      <p className="text-gray-500 text-sm mt-1">Overview</p>
    </div>
    
    <div className="flex justify-end mb-6">
      <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 shadow-sm hover:bg-gray-50">
        <Calendar className="w-4 h-4 text-gray-500" />
        Last 30 Days
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-gray-500 text-sm font-medium mb-2">Total conversations</div>
        <div className="text-3xl font-bold text-gray-900">1,284</div>
        <div className="text-emerald-600 text-sm mt-3 flex items-center gap-1 font-medium bg-emerald-50 w-fit px-2 py-0.5 rounded">↑ 12% vs last period</div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-gray-500 text-sm font-medium mb-2">Avg messages per chat</div>
        <div className="text-3xl font-bold text-gray-900">6.4</div>
        <div className="text-emerald-600 text-sm mt-3 flex items-center gap-1 font-medium bg-emerald-50 w-fit px-2 py-0.5 rounded">↑ 3% vs last period</div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="text-gray-500 text-sm font-medium mb-2">Resolution rate</div>
        <div className="text-3xl font-bold text-gray-900">89%</div>
        <div className="text-emerald-600 text-sm mt-3 flex items-center gap-1 font-medium bg-emerald-50 w-fit px-2 py-0.5 rounded">↑ 5% vs last period</div>
      </div>
    </div>

    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-96 flex flex-col">
      <h3 className="text-gray-900 font-semibold mb-8">Conversations over time</h3>
      <div className="flex-1 flex items-end justify-between gap-3 pt-4 border-b border-gray-100 pb-2">
        {[40, 25, 60, 45, 80, 55, 90, 75, 40, 65, 85, 50, 70, 60].map((height, i) => (
          <div key={i} className="w-full bg-gray-200 hover:bg-gray-300 rounded-t-sm transition-colors relative group" style={{ height: `${height}%` }}>
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs font-medium py-1 px-2 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-10 shadow-sm">
              {height * 3}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-400 font-medium mt-3">
        <span>Feb 14</span>
        <span>Mar 01</span>
        <span>Mar 16</span>
      </div>
    </div>
  </div>
);

const AnalyticsTopicsView = () => {
  const topics = [
    { name: "Pricing questions", count: 428, percent: 85 },
    { name: "API troubleshooting", count: 312, percent: 65 },
    { name: "Onboarding", count: 245, percent: 50 },
    { name: "Account issues", count: 180, percent: 35 },
    { name: "Feature requests", count: 95, percent: 20 },
  ];

  return (
    <div className="space-y-6 max-w-5xl">
      <h2 className="font-semibold text-2xl text-gray-900">Topics</h2>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <div className="space-y-8">
          {topics.map((topic, i) => (
            <div key={i}>
              <div className="flex justify-between text-sm mb-3">
                <span className="font-medium text-gray-900">{topic.name}</span>
                <span className="text-gray-500 font-medium">{topic.count} conversations</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-primary h-2.5 rounded-full transition-all duration-500" style={{ width: `${topic.percent}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AnalyticsSentimentView = () => (
  <div className="space-y-6 max-w-5xl">
    <h2 className="font-semibold text-2xl text-gray-900">Sentiment</h2>
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-10">
      <h3 className="text-gray-900 font-semibold mb-10 text-center text-lg">Overall Customer Sentiment</h3>
      
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <div className="flex justify-between text-sm mb-3">
            <span className="font-medium text-gray-900 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm"></span> Positive
            </span>
            <span className="text-gray-900 font-bold">68%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div className="bg-emerald-500 h-3 rounded-full transition-all duration-500" style={{ width: '68%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-3">
            <span className="font-medium text-gray-900 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-gray-400 shadow-sm"></span> Neutral
            </span>
            <span className="text-gray-900 font-bold">24%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div className="bg-gray-400 h-3 rounded-full transition-all duration-500" style={{ width: '24%' }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-3">
            <span className="font-medium text-gray-900 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 shadow-sm"></span> Negative
            </span>
            <span className="text-gray-900 font-bold">8%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
            <div className="bg-rose-500 h-3 rounded-full transition-all duration-500" style={{ width: '8%' }}></div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SettingsGeneralView = ({ agent }: { agent: any }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <h2 className="font-semibold text-2xl text-gray-900">General</h2>
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 space-y-8">
        <div>
          <h3 className="font-semibold text-gray-900 mb-1 text-lg">Agent details</h3>
          <p className="text-sm text-gray-500 mb-6">Basic information about your agent.</p>
          
          <div className="bg-gray-50 rounded-xl p-5 space-y-4 mb-8 border border-gray-100">
            <div className="flex justify-between items-center text-sm border-b border-gray-200 pb-4">
              <span className="text-gray-600 font-medium">Agent ID</span>
              <div className="flex items-center gap-2">
                <code className="bg-white px-2.5 py-1 border border-gray-200 rounded-md text-gray-800 font-mono text-xs">{agent?.id || 'agent_123abc'}</code>
                <button onClick={handleCopy} className="p-1.5 text-gray-400 hover:text-gray-800 hover:bg-gray-200 rounded-md transition-colors">
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm pt-1">
              <span className="text-gray-600 font-medium">Size</span>
              <span className="font-medium text-gray-900">887 KB</span>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
              <input 
                type="text" 
                defaultValue={agent?.name || "Support Assistant"} 
                className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all"
              />
            </div>
            <button className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <h3 className="font-semibold text-gray-900 mb-1 text-lg">Credits limit</h3>
        <p className="text-sm text-gray-500 mb-8">Limit the number of messages this agent can consume.</p>
        
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
          <div>
            <span className="text-sm font-medium text-gray-900 block mb-1">Set credits limit on agent</span>
            <span className="text-xs text-gray-500">Agent will pause when limit is reached</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" defaultChecked />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Monthly limit</label>
          <input 
            type="number" 
            defaultValue="1000" 
            className="w-full max-w-xs bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all"
          />
        </div>
      </div>
    </div>
  );
};

const SettingsAIView = () => (
  <div className="space-y-8 max-w-4xl">
    <h2 className="font-semibold text-2xl text-gray-900">AI</h2>
    
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
      <h3 className="font-semibold text-gray-900 mb-1 text-lg">AI model</h3>
      <p className="text-sm text-gray-500 mb-6">Choose the underlying language model for your agent.</p>
      
      <div className="mb-8">
        <select className="w-full max-w-md bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400 appearance-none shadow-sm font-medium text-gray-700">
          <option>GPT-4o</option>
          <option>GPT-4 Turbo</option>
          <option>Claude 3.5 Sonnet</option>
          <option>GPT-3.5 Turbo</option>
        </select>
      </div>

      <div className="bg-orange-50 border border-orange-100 rounded-xl p-5 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-primary" />
            Upgrade for more advanced models
          </h4>
          <p className="text-sm text-gray-600">Get access to Claude 3 Opus and specialized enterprise models.</p>
        </div>
        <button className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">
          Upgrade
        </button>
      </div>
    </div>

    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="font-semibold text-gray-900 mb-1 text-lg">Base Instructions</h3>
          <p className="text-sm text-gray-500">The core prompt that dictates the agent's personality and behavior.</p>
        </div>
        <div className="flex gap-2 items-center">
          <select className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none font-medium shadow-sm">
            <option>Base Instructions</option>
            <option>Strict Support</option>
            <option>Sales Assistant</option>
          </select>
          <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg border border-gray-200 shadow-sm transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <textarea 
        className="w-full h-80 bg-gray-50 border border-gray-200 rounded-xl p-5 text-sm font-mono text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400 focus:bg-white transition-all leading-relaxed resize-none shadow-inner"
        defaultValue={`You are a helpful and professional customer support agent for our SaaS platform.
Your primary goal is to resolve user issues quickly and accurately based ONLY on the provided knowledge base.

Guidelines:
1. Always be polite and empathetic.
2. If you don't know the answer based on the knowledge base, say "I don't have that information right now, but let me connect you with a human agent." Do NOT make up answers.
3. Keep responses concise and easy to read. Use bullet points when explaining steps.
4. Always ask if the user needs further assistance after answering their question.`}
      />
      <div className="mt-6 flex justify-end">
        <button className="px-5 py-2.5 bg-primary text-white rounded-lg text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">
          Save Instructions
        </button>
      </div>
    </div>
  </div>
);

const DeployView = () => {
  const [activeTab, setActiveTab] = useState("content");
  const [appearance, setAppearance] = useState<"light" | "dark">("light");
  const [primaryColor, setPrimaryColor] = useState("#FF6633");
  const [useColorForHeader, setUseColorForHeader] = useState(false);
  const [bubbleColor, setBubbleColor] = useState("#000000");
  const [bubbleAlign, setBubbleAlign] = useState<"left" | "right">("right");

  return (
    <div className="flex h-[calc(100vh-4rem)] -mt-8 -mx-8 bg-white overflow-hidden">
      {/* Left Settings Panel */}
      <div className="w-[45%] border-r border-gray-200 flex flex-col h-full overflow-y-auto bg-white">
        <div className="p-8 border-b border-gray-200 space-y-6">
          <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-900 flex items-center gap-1.5 w-fit font-medium transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Control Panel
          </Link>
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-2xl text-gray-900">Chat widget</h2>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>
        </div>

        <div className="flex px-8 pt-4 border-b border-gray-200 gap-8 sticky top-0 bg-white z-10">
          {["Content", "Style"].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className={cn(
                "pb-4 text-sm font-medium transition-colors relative",
                activeTab === tab.toLowerCase() ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
              )}
            >
              {tab}
              {activeTab === tab.toLowerCase() && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          ))}
        </div>

        <div className="p-8 space-y-8 flex-1">
          {activeTab === "content" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1.5">Display name</label>
                <input type="text" defaultValue="Support Bot" className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all shadow-sm" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1">Initial messages</label>
                <p className="text-xs text-gray-500 mb-3">The message the bot will send when the chat is opened.</p>
                <textarea 
                  defaultValue="Hi! What can I help you with?" 
                  className="w-full bg-white border border-gray-300 rounded-lg p-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all h-28 shadow-sm resize-none" 
                />
              </div>

              <div className="border border-gray-200 rounded-xl p-5 bg-gray-50/50">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-900">Suggested messages</label>
                    <p className="text-xs text-gray-500 mt-0.5">Show suggested questions to users to help them start.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 mb-1.5">Message placeholder</label>
                <input type="text" defaultValue="Type your message..." className="w-full bg-white border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400 transition-all shadow-sm" />
              </div>
            </>
          )}
          {activeTab === "style" && (
            <div className="space-y-8">

              {/* Appearance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Appearance</label>
                <div className="flex gap-4">
                  {/* Light card */}
                  <button
                    onClick={() => setAppearance("light")}
                    className={cn(
                      "flex-1 rounded-xl border-2 overflow-hidden transition-all",
                      appearance === "light" ? "border-primary" : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <div className="bg-white p-4 h-20 flex flex-col gap-2">
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 bg-gray-100 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-gray-400" />
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full w-3/4" />
                      <div className="h-2 bg-gray-100 rounded-full w-1/2" />
                    </div>
                    <div className="flex items-center justify-between px-3 py-2 bg-white border-t border-gray-100">
                      <span className="text-xs font-medium text-gray-700">Light</span>
                      <div className={cn("w-4 h-4 rounded-full border-2 flex items-center justify-center", appearance === "light" ? "border-primary" : "border-gray-300")}>
                        {appearance === "light" && <div className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                    </div>
                  </button>
                  {/* Dark card */}
                  <button
                    onClick={() => setAppearance("dark")}
                    className={cn(
                      "flex-1 rounded-xl border-2 overflow-hidden transition-all",
                      appearance === "dark" ? "border-primary" : "border-gray-200 hover:border-gray-300"
                    )}
                  >
                    <div className="bg-gray-900 p-4 h-20 flex flex-col gap-2">
                      <div className="w-5 h-5 rounded-full border-2 border-gray-600 bg-gray-700 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-gray-500" />
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full w-3/4" />
                      <div className="h-2 bg-gray-800 rounded-full w-1/2" />
                    </div>
                    <div className="flex items-center justify-between px-3 py-2 bg-gray-900 border-t border-gray-700">
                      <span className="text-xs font-medium text-gray-300">Dark</span>
                      <div className={cn("w-4 h-4 rounded-full border-2 flex items-center justify-center", appearance === "dark" ? "border-primary" : "border-gray-600")}>
                        {appearance === "dark" && <div className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="border-t border-gray-100" />

              {/* Profile picture */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Profile picture</label>
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center text-white font-bold text-lg">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-500">
                      <UploadCloud className="w-4 h-4" />
                    </button>
                    <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-500">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Chat icon */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Chat icon</label>
                <p className="text-xs text-gray-400 mb-3">JPG, PNG, and SVG up to 1MB</p>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
                  <UploadCloud className="w-4 h-4" /> Upload
                </button>
              </div>

              <div className="border-t border-gray-100" />

              {/* Primary color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Primary color</label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors shadow-sm">
                    <input
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="sr-only"
                    />
                    <div className="w-5 h-5 rounded-md shadow-inner border border-black/10" style={{ backgroundColor: primaryColor }} />
                    <span className="text-sm font-mono text-gray-700">{primaryColor.toUpperCase()}</span>
                  </label>
                  <button onClick={() => setPrimaryColor("#FF6633")} className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-400">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Use primary color for header */}
              <div className="flex items-center justify-between">
                <label className="text-sm text-gray-700">Use primary color for header</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" checked={useColorForHeader} onChange={(e) => setUseColorForHeader(e.target.checked)} />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              <div className="border-t border-gray-100" />

              {/* Chat bubble button color */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Chat bubble button color</label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors shadow-sm">
                    <input
                      type="color"
                      value={bubbleColor}
                      onChange={(e) => setBubbleColor(e.target.value)}
                      className="sr-only"
                    />
                    <div className="w-5 h-5 rounded-md shadow-inner border border-black/10" style={{ backgroundColor: bubbleColor }} />
                    <span className="text-sm font-mono text-gray-700">{bubbleColor.toUpperCase()}</span>
                  </label>
                  <button onClick={() => setBubbleColor("#000000")} className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-400">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="border-t border-gray-100" />

              {/* Align chat bubble button */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Align chat bubble button</label>
                <div className="space-y-2.5">
                  {(["left", "right"] as const).map((align) => (
                    <label key={align} className="flex items-center gap-3 cursor-pointer">
                      <div
                        onClick={() => setBubbleAlign(align)}
                        className={cn(
                          "w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                          bubbleAlign === align ? "border-primary" : "border-gray-300"
                        )}
                      >
                        {bubbleAlign === align && <div className="w-2 h-2 rounded-full bg-primary" />}
                      </div>
                      <span className="text-sm text-gray-700 capitalize">{align} align</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* Right Preview Panel */}
      <div className="w-[55%] bg-[#f4f4f5] relative overflow-hidden flex flex-col justify-end p-12" style={{ backgroundImage: 'radial-gradient(#d4d4d8 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
        
        {/* Floating Chat Widget Preview */}
        <div className="w-full max-w-[380px] self-end bg-white rounded-2xl shadow-2xl flex flex-col h-[650px] border border-gray-200 overflow-hidden z-10 mr-4 mb-4">
          <div className="bg-secondary text-white px-5 py-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-sm">Agent Name</div>
                <div className="text-[10px] text-gray-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Replies instantly
                </div>
              </div>
            </div>
            <button className="text-white/70 hover:text-white transition-colors"><RefreshCw className="w-4 h-4" /></button>
          </div>
          
          <div className="flex-1 p-5 overflow-y-auto space-y-5 bg-[#f8f9fa]">
            <div className="text-center text-[10px] text-gray-400 font-medium my-2">Today, 10:42 AM</div>
            
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
                <Bot className="w-4 h-4 text-gray-700" />
              </div>
              <div className="bg-white border border-gray-200 text-gray-800 p-3.5 rounded-2xl rounded-tl-sm text-sm shadow-sm leading-relaxed">
                Hi! What can I help you with?
              </div>
            </div>
            
            <div className="flex justify-end">
              <div className="bg-secondary text-white p-3.5 rounded-2xl rounded-tr-sm text-sm shadow-sm">
                Hello, I need some help.
              </div>
            </div>
          </div>

          <div className="bg-white border-t border-gray-100">
            <div className="p-4">
              <div className="relative flex items-center">
                <input type="text" placeholder="Type your message..." className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-12 py-3.5 text-sm focus:outline-none focus:border-gray-300 focus:bg-white transition-colors" disabled />
                <button className="absolute right-2 p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="text-center pb-3 text-[10px] text-gray-400 flex items-center justify-center gap-1 font-medium bg-gray-50 border-t border-gray-100 py-2">
              Powered by <span className="font-semibold text-gray-600">Nexus</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simplified icon component
const LifeBuoyIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="14.83" y1="9.17" x2="18.36" y2="5.64"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/>
  </svg>
);

const SettingsIntegrationsView = () => {
  const integrations = [
    { name: "Slack", desc: "Respond to users directly in Slack channels.", icon: <Slack className="w-7 h-7 text-[#E01E5A]" />, connected: true },
    { name: "WhatsApp", desc: "Deploy your agent on WhatsApp Business.", icon: <MessageCircle className="w-7 h-7 text-[#25D366]" />, connected: false },
    { name: "Zendesk", desc: "Handoff to human agents in Zendesk.", icon: <LifeBuoyIcon className="w-7 h-7 text-[#03363D]" />, connected: false },
    { name: "Intercom", desc: "Integrate with Intercom inbox.", icon: <MessageSquare className="w-7 h-7 text-blue-500" />, connected: false },
    { name: "Email", desc: "Have the agent reply to support emails.", icon: <Mail className="w-7 h-7 text-gray-700" />, connected: false },
    { name: "Zapier", desc: "Connect with 5000+ apps via Zapier.", icon: <Zap className="w-7 h-7 text-[#FF4A00]" />, connected: false },
  ];

  return (
    <div className="space-y-8 max-w-5xl">
      <h2 className="font-semibold text-2xl text-gray-900">Integrations</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {integrations.map((int, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 flex items-start gap-5 shadow-sm hover:shadow-md transition-all group cursor-pointer hover:border-gray-300">
            <div className="w-14 h-14 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 border border-gray-100 group-hover:bg-white group-hover:shadow-sm transition-all">
              {int.icon}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1.5">
                <h3 className="font-semibold text-gray-900 text-lg">{int.name}</h3>
                {int.connected && (
                  <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Connected
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-500 mb-5 leading-relaxed h-10">{int.desc}</p>
              <button className={cn(
                "text-sm font-medium px-4 py-2 rounded-lg w-full transition-colors",
                int.connected 
                  ? "bg-gray-50 text-gray-700 border border-gray-200 hover:bg-gray-100" 
                  : "bg-primary text-white hover:opacity-90 shadow-sm"
              )}>
                {int.connected ? "Configure" : "Connect"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const DataSourcesView = () => {
  const [activeTab, setActiveTab] = useState("files");
  
  return (
    <div className="space-y-8 max-w-5xl">
      <h2 className="font-semibold text-2xl text-gray-900">Knowledge Base</h2>
      
      <div className="flex border-b border-gray-200 gap-8">
        {["Files", "Website", "Text"].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className={cn(
              "pb-4 text-sm font-medium transition-colors relative",
              activeTab === tab.toLowerCase() ? "text-gray-900" : "text-gray-500 hover:text-gray-700"
            )}
          >
            {tab}
            {activeTab === tab.toLowerCase() && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      {activeTab === "files" && (
        <div className="space-y-8">
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-16 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer group">
            <div className="w-14 h-14 bg-white rounded-full shadow-sm flex items-center justify-center mb-5 border border-gray-200 group-hover:scale-105 transition-transform">
              <UploadCloud className="w-6 h-6 text-gray-500" />
            </div>
            <h3 className="text-gray-900 font-semibold mb-2 text-lg">Upload files</h3>
            <p className="text-gray-500 text-sm mb-6">Drag and drop PDF, DOCX, or TXT files here, up to 10MB each</p>
            <button className="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium shadow-sm hover:bg-gray-50 transition-colors">
              Browse files
            </button>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4 text-lg">Uploaded files (2)</h3>
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
              <div className="divide-y divide-gray-100">
                <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900 mb-0.5">product_manual_v2.pdf</div>
                      <div className="text-xs text-gray-500 font-medium">2.4 MB • Uploaded 2 days ago</div>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"><Trash className="w-4 h-4" /></button>
                </div>
                <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2.5 bg-gray-100 text-gray-600 rounded-lg">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900 mb-0.5">company_policies.txt</div>
                      <div className="text-xs text-gray-500 font-medium">14 KB • Uploaded 1 week ago</div>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"><Trash className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {activeTab === "website" && (
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-2 text-lg">Crawl a website</h3>
            <p className="text-sm text-gray-500 mb-6">Enter a URL to extract text content from its pages to train your agent.</p>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Globe className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input type="text" placeholder="https://example.com" className="w-full bg-white border border-gray-300 rounded-lg pl-10 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-400 shadow-sm transition-all" />
              </div>
              <button className="px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-medium shadow-sm hover:opacity-90 transition-opacity">Fetch</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};



// --- Main Layout Component ---

export default function AgentControlPanel() {
  const params = useParams<{ agentId: string; "*": string }>();
  const { data: agent } = useGetAgent(params.agentId || "");

  // Wouter v3: wildcard param captures everything after /dashboard/:agentId/
  const sectionPath = (params["*"] || "simulator").replace(/^\//, "") || "simulator";
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    sessions: sectionPath.startsWith('sessions'),
    insights: sectionPath.startsWith('insights'),
    "knowledge-base": sectionPath.startsWith('knowledge-base'),
    configuration: sectionPath.startsWith('configuration'),
  });

  const toggleMenu = (menu: string) => {
    setOpenMenus(prev => ({ ...prev, [menu]: !prev[menu] }));
  };

  const navItems = [
    { id: "simulator", label: "Console", icon: <Play className="w-[18px] h-[18px]" /> },
    { 
      id: "sessions", 
      label: "Sessions", 
      icon: <History className="w-[18px] h-[18px]" />,
      subItems: [
        { id: "sessions/conversations", label: "Conversations" }
      ]
    },
    { 
      id: "insights", 
      label: "Insights", 
      icon: <BarChart3 className="w-[18px] h-[18px]" />,
      subItems: [
        { id: "insights/overview", label: "Overview" },
        { id: "insights/topics", label: "Topics" },
        { id: "insights/sentiment", label: "Sentiment" }
      ]
    },
    { 
      id: "knowledge-base", 
      label: "Knowledge Base", 
      icon: <Database className="w-[18px] h-[18px]" />,
      subItems: [
        { id: "knowledge-base/files", label: "Files" },
        { id: "knowledge-base/website", label: "Website" },
        { id: "knowledge-base/text", label: "Text" }
      ]
    },
    { id: "launch", label: "Launch", icon: <Rocket className="w-[18px] h-[18px]" /> },
    { 
      id: "configuration", 
      label: "Configuration", 
      icon: <Settings className="w-[18px] h-[18px]" />,
      subItems: [
        { id: "configuration/general", label: "General" },
        { id: "configuration/ai", label: "AI" },
        { id: "configuration/integrations", label: "Integrations" }
      ]
    }
  ];

  const renderContent = () => {
    switch (sectionPath) {
      case "simulator": return <PlaygroundView />;
      case "sessions/conversations": return <ChatLogsView />;
      case "insights/overview": return <AnalyticsChatsView />;
      case "insights/topics": return <AnalyticsTopicsView />;
      case "insights/sentiment": return <AnalyticsSentimentView />;
      case "configuration/general": return <SettingsGeneralView agent={agent} />;
      case "configuration/ai": return <SettingsAIView />;
      case "launch": return <DeployView />;
      case "configuration/integrations": return <SettingsIntegrationsView />;
      case "knowledge-base/files": 
      case "knowledge-base/website":
      case "knowledge-base/text":
        return <DataSourcesView />;
      default: 
        return (
          <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 text-gray-500">
            <Settings className="w-8 h-8 text-gray-400 mb-3" />
            <p className="font-medium text-gray-900">Under Construction</p>
            <p className="text-sm">View for "{sectionPath}" is being built.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen w-full bg-white text-gray-900 font-sans overflow-hidden">
      
      {/* Sidebar */}
      <div className="w-[240px] h-full bg-[#f9fafb] border-r border-gray-200 flex flex-col flex-shrink-0 z-20">
        
        {/* Workspace Breadcrumb Header */}
        <div className="px-5 py-5 mb-2 flex items-center gap-3 hover:bg-gray-100 transition-colors cursor-pointer border-b border-gray-200/80">
          <div className="w-7 h-7 rounded-md bg-primary text-white flex items-center justify-center text-xs font-bold shadow-sm">G</div>
          <div className="flex flex-col flex-1 min-w-0">
            <span className="text-[10px] text-gray-500 font-bold tracking-wider uppercase mb-0.5">gk-ws</span>
            <span className="text-sm font-semibold text-gray-900 truncate leading-none">
              {agent?.name || "Agent Name"}
            </span>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3 space-y-1 py-2 custom-scrollbar">
          {navItems.map((item) => {
            const isSubItemActive = item.subItems?.some(sub => sub.id === sectionPath);
            const isDirectActive = sectionPath === item.id;
            const isParentActive = isDirectActive || isSubItemActive;
            
            return (
              <div key={item.id} className="mb-1">
                {item.subItems ? (
                  <button 
                    onClick={() => toggleMenu(item.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 rounded-lg text-[14px] transition-all duration-200",
                      isParentActive && !openMenus[item.id] ? "bg-gray-100 text-gray-900 font-medium" : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      {React.cloneElement(item.icon, { className: cn("w-[18px] h-[18px]", isParentActive && !openMenus[item.id] ? "text-gray-900" : "text-gray-500") })}
                      <span>{item.label}</span>
                    </div>
                    <ChevronDown className={cn("w-4 h-4 transition-transform duration-200 text-gray-400", openMenus[item.id] ? "" : "-rotate-90")} />
                  </button>
                ) : (
                  <Link href={`/dashboard/${params.agentId || 'current'}/${item.id}`}>
                    <div className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[14px] transition-all duration-200 cursor-pointer relative",
                      isDirectActive 
                        ? "bg-primary text-white font-medium shadow-sm" 
                        : "text-gray-600 hover:bg-gray-100/80 hover:text-gray-900"
                    )}>
                      {React.cloneElement(item.icon, { className: cn("w-[18px] h-[18px]", isDirectActive ? "text-white/90" : "text-gray-500") })}
                      <span>{item.label}</span>
                    </div>
                  </Link>
                )}

                {/* Sub-items */}
                {item.subItems && openMenus[item.id] && (
                  <div className="mt-1 pl-10 space-y-1 relative before:absolute before:left-[23px] before:top-2 before:bottom-2 before:w-px before:bg-gray-200">
                    {item.subItems.map((subItem) => (
                      <Link key={subItem.id} href={`/dashboard/${params.agentId || 'current'}/${subItem.id}`}>
                        <div className={cn(
                          "px-3 py-2 rounded-lg text-[13px] transition-all duration-200 cursor-pointer",
                          sectionPath === subItem.id
                            ? "bg-primary/10 text-primary font-medium relative before:absolute before:left-[-17px] before:top-[15px] before:w-[12px] before:h-px before:bg-primary"
                            : "text-gray-500 hover:text-gray-900 hover:bg-gray-50 relative before:absolute before:left-[-17px] before:top-[15px] before:w-[12px] before:h-px before:bg-transparent hover:before:bg-gray-300"
                        )}>
                          {subItem.label}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white overflow-y-auto relative">
        <div className="max-w-7xl mx-auto p-10 min-h-full">
          {renderContent()}
        </div>
      </div>
      
    </div>
  );
}
