import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { ShieldAlert, Zap, MessageSquareQuote, X, Plus, Bot } from "lucide-react";
import type { AnalyzeResult } from "@workspace/api-client-react/src/generated/api.schemas";

interface Props {
  data: Partial<AnalyzeResult>;
  onNext: (data: Partial<AnalyzeResult>) => void;
  onBack: () => void;
}

const TABS = [
  { key: "capabilities", label: "Capabilities", icon: Zap, color: "text-violet-600", bg: "bg-violet-100", border: "border-violet-200", ring: "ring-violet-300" },
  { key: "topics", label: "Support Topics", icon: MessageSquareQuote, color: "text-cyan-600", bg: "bg-cyan-100", border: "border-cyan-200", ring: "ring-cyan-300" },
  { key: "escalations", label: "Escalation Rules", icon: ShieldAlert, color: "text-rose-600", bg: "bg-rose-100", border: "border-rose-200", ring: "ring-rose-300" },
] as const;

type TabKey = typeof TABS[number]["key"];

export function Phase3Blueprint({ data, onNext, onBack }: Props) {
  const [capabilities, setCapabilities] = useState<string[]>(data.suggestedCapabilities || []);
  const [topics, setTopics] = useState<string[]>(data.supportTopics || []);
  const [escalations, setEscalations] = useState<string[]>(data.suggestedEscalations || []);
  const [activeTab, setActiveTab] = useState<TabKey>("capabilities");
  const [inputValue, setInputValue] = useState("");

  const itemsMap: Record<TabKey, string[]> = { capabilities, topics, escalations };
  const settersMap: Record<TabKey, (v: string[]) => void> = {
    capabilities: setCapabilities,
    topics: setTopics,
    escalations: setEscalations,
  };

  const activeItems = itemsMap[activeTab];
  const setActiveItems = settersMap[activeTab];
  const activeTabMeta = TABS.find((t) => t.key === activeTab)!;

  const addItem = () => {
    const val = inputValue.trim();
    if (val && !activeItems.includes(val)) {
      setActiveItems([...activeItems, val]);
      setInputValue("");
    }
  };

  const removeItem = (index: number) => {
    setActiveItems(activeItems.filter((_, i) => i !== index));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-3 text-glow">Agent Blueprint</h2>
        <p className="text-gray-600 text-base">Define what your agent can do and when to hand off to a human.</p>
      </div>

      {/* Agent Role Banner */}
      <GlassCard className="mb-6 flex items-center gap-4 py-4 px-6 bg-white border border-gray-200">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-100 to-cyan-100 border border-gray-200 flex items-center justify-center shrink-0">
          <Bot className="w-6 h-6 text-violet-600" />
        </div>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">Agent Role</p>
          <p className="text-gray-900 font-semibold text-lg">Customer Support AI Agent</p>
          <p className="text-gray-500 text-sm">{data.companyName || "Your Company"} · {data.industry || "General"}</p>
        </div>
        <div className="ml-auto flex gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 border border-emerald-200">Active</span>
        </div>
      </GlassCard>

      {/* Tab Switcher */}
      <div className="flex gap-2 mb-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => { setActiveTab(tab.key); setInputValue(""); }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border ${
                isActive
                  ? `${tab.bg} ${tab.border} ${tab.color} ring-1 ${tab.ring}`
                  : "bg-white border-gray-200 text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              <span className={`ml-1 text-xs px-1.5 py-0.5 rounded-full ${isActive ? "bg-white/50" : "bg-gray-100"}`}>
                {itemsMap[tab.key].length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <GlassCard className="min-h-[260px] flex flex-col bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.18 }}
            className="flex-1 flex flex-col"
          >
            {/* Chips */}
            <div className="flex flex-wrap gap-2 mb-6 min-h-[100px] content-start">
              {activeItems.length === 0 && (
                <p className="text-gray-400 text-sm mt-4 w-full text-center">
                  No {activeTabMeta.label.toLowerCase()} yet — add one below
                </p>
              )}
              {activeItems.map((item, i) => (
                <motion.span
                  key={item + i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${activeTabMeta.bg} ${activeTabMeta.border} ${activeTabMeta.color}`}
                >
                  {item}
                  <button
                    onClick={() => removeItem(i)}
                    className="ml-0.5 opacity-50 hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </motion.span>
              ))}
            </div>

            {/* Add Input */}
            <div className="flex gap-2 mt-auto pt-4 border-t border-gray-100">
              <input
                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                placeholder={`Add a ${activeTabMeta.label.toLowerCase().replace(/s$/, "")}…`}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addItem()}
              />
              <button
                onClick={addItem}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${activeTabMeta.bg} ${activeTabMeta.border} ${activeTabMeta.color} hover:brightness-95`}
              >
                <Plus className="w-4 h-4" />
                Add
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </GlassCard>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-8">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-900 transition-colors px-4 py-2 text-sm">
          ← Back
        </button>
        <GlowingButton
          onClick={() =>
            onNext({
              ...data,
              suggestedCapabilities: capabilities,
              supportTopics: topics,
              suggestedEscalations: escalations,
            })
          }
        >
          Configure Personality
        </GlowingButton>
      </div>
    </motion.div>
  );
}