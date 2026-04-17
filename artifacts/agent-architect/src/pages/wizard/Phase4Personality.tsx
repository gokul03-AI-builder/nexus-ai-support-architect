import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Settings2, Volume2, AlignLeft, ShieldCheck } from "lucide-react";
import type { CreateAgentRequestTone, CreateAgentRequestResponseLength, CreateAgentRequestEscalationThreshold } from "@workspace/api-client-react/src/generated/api.schemas";

interface Props {
  onNext: (config: { tone: CreateAgentRequestTone, length: CreateAgentRequestResponseLength, threshold: CreateAgentRequestEscalationThreshold }) => void;
  onBack: () => void;
  isCreating: boolean;
}

const RadioPill = ({ options, value, onChange }: { options: string[], value: string, onChange: (v: any) => void }) => (
  <div className="flex p-1 rounded-xl bg-gray-100 border border-gray-200 w-full">
    {options.map((opt) => (
      <button
        key={opt}
        onClick={() => onChange(opt)}
        className={`flex-1 py-3 text-sm font-medium rounded-lg transition-all duration-300 capitalize ${
          value === opt 
            ? "bg-white text-gray-900 shadow-sm border border-gray-200" 
            : "text-gray-500 hover:text-gray-700"
        }`}
      >
        {opt}
      </button>
    ))}
  </div>
);

export function Phase4Personality({ onNext, onBack, isCreating }: Props) {
  const [tone, setTone] = useState<CreateAgentRequestTone>("professional");
  const [length, setLength] = useState<CreateAgentRequestResponseLength>("balanced");
  const [threshold, setThreshold] = useState<CreateAgentRequestEscalationThreshold>("medium");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Personality & Behavior</h2>
        <p className="text-gray-600 text-lg">Tune how your agent interacts with customers.</p>
      </div>

      <GlassCard className="space-y-8 p-8 relative overflow-hidden bg-white">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <div className="space-y-4 relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-gray-900">
              <Volume2 className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-lg">Voice Tone</h3>
            </div>
            <span className="text-sm text-gray-500">How should it sound?</span>
          </div>
          <RadioPill 
            options={["friendly", "professional", "technical"]} 
            value={tone} 
            onChange={setTone} 
          />
        </div>

        <div className="space-y-4 relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-gray-900">
              <AlignLeft className="w-5 h-5 text-accent" />
              <h3 className="font-semibold text-lg">Response Length</h3>
            </div>
            <span className="text-sm text-gray-500">Verbosity preference</span>
          </div>
          <RadioPill 
            options={["short", "balanced", "detailed"]} 
            value={length} 
            onChange={setLength} 
          />
        </div>

        <div className="space-y-4 relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-gray-900">
              <ShieldCheck className="w-5 h-5 text-rose-500" />
              <h3 className="font-semibold text-lg">Escalation Threshold</h3>
            </div>
            <span className="text-sm text-gray-500">When to involve humans?</span>
          </div>
          <RadioPill 
            options={["low", "medium", "high"]} 
            value={threshold} 
            onChange={setThreshold} 
          />
        </div>
      </GlassCard>

      <div className="flex justify-between items-center mt-12">
        <button onClick={onBack} disabled={isCreating} className="text-gray-500 hover:text-gray-900 transition-colors px-4 py-2 disabled:opacity-50">
          Back
        </button>
        <GlowingButton onClick={() => onNext({ tone, length, threshold })} isLoading={isCreating}>
          <Settings2 className="w-4 h-4 mr-2" />
          Initialize Agent
        </GlowingButton>
      </div>
    </motion.div>
  );
}