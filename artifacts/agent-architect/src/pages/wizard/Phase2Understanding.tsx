import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Building2, Briefcase, ListFilter } from "lucide-react";
import type { AnalyzeResult } from "@workspace/api-client-react/src/generated/api.schemas";

interface Props {
  data: AnalyzeResult;
  onNext: (data: Partial<AnalyzeResult>) => void;
  onBack: () => void;
}

export function Phase2Understanding({ data, onNext, onBack }: Props) {
  const [formData, setFormData] = useState<AnalyzeResult>(data);

  const handleChange = (field: keyof AnalyzeResult, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Company Profile Detected</h2>
        <p className="text-gray-600 text-lg">We analyzed your site. Review and refine what we found.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <GlassCard className="space-y-4">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Building2 className="w-5 h-5" />
            <h3 className="font-semibold text-lg text-gray-900">Identity</h3>
          </div>
          <div>
            <label className="block text-sm text-gray-500 mb-1">Company Name</label>
            <input 
              className="w-full glass-input p-3" 
              value={formData.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-500 mb-1">Industry</label>
            <input 
              className="w-full glass-input p-3" 
              value={formData.industry}
              onChange={(e) => handleChange('industry', e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-500 mb-1">Company Type</label>
            <input 
              className="w-full glass-input p-3" 
              value={formData.companyType}
              onChange={(e) => handleChange('companyType', e.target.value)}
            />
          </div>
        </GlassCard>

        <GlassCard className="space-y-4">
          <div className="flex items-center gap-2 text-accent mb-2">
            <Briefcase className="w-5 h-5" />
            <h3 className="font-semibold text-lg text-gray-900">Core Business</h3>
          </div>
          <div>
            <label className="block text-sm text-gray-500 mb-2">AI Summary</label>
            <textarea 
              className="w-full glass-input p-3 min-h-[120px] resize-none" 
              value={formData.summary}
              onChange={(e) => handleChange('summary', e.target.value)}
            />
          </div>
        </GlassCard>

        <GlassCard className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 text-gray-900 mb-4">
            <ListFilter className="w-5 h-5" />
            <h3 className="font-semibold text-lg">Key Offerings</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.keyOfferings.map((item, i) => (
              <div key={i} className="px-3 py-1.5 rounded-lg bg-gray-100 border border-gray-200 text-sm text-gray-800">
                {item}
              </div>
            ))}
            <div className="px-3 py-1.5 rounded-lg border border-dashed border-gray-300 text-sm text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
              + Add offering
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="flex justify-between items-center mt-12">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-900 transition-colors px-4 py-2">
          Back
        </button>
        <GlowingButton onClick={() => onNext(formData)}>
          Confirm & Design Agent
        </GlowingButton>
      </div>
    </motion.div>
  );
}