import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useAnalyzeWebsite } from "@workspace/api-client-react";
import { Loader2, Search, BrainCircuit, LayoutTemplate } from "lucide-react";
import type { AnalyzeResult } from "@workspace/api-client-react/src/generated/api.schemas";

interface Props {
  url: string;
  onComplete: (data: AnalyzeResult) => void;
}

const steps = [
  { icon: Search, text: "Crawling website structure..." },
  { icon: BrainCircuit, text: "Extracting company knowledge..." },
  { icon: LayoutTemplate, text: "Formulating support blueprint..." }
];

export function Phase1Discovery({ url, onComplete }: Props) {
  const { mutate, isPending, isError, error } = useAnalyzeWebsite();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Cycle through animation steps visually
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2500);

    // Trigger actual API call
    mutate(
      { data: { url } },
      {
        onSuccess: (data) => {
          setTimeout(() => onComplete(data), 1000); // Give final animation time to settle
        }
      }
    );

    return () => clearInterval(interval);
  }, [url, mutate, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-48 h-48 mb-12 flex items-center justify-center"
      >
        {/* Animated rings */}
        <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_4s_linear_infinite]" />
        <div className="absolute inset-4 rounded-full border border-accent/30 animate-[spin_3s_linear_infinite_reverse]" />
        <div className="absolute inset-8 rounded-full border border-gray-200 animate-[spin_5s_linear_infinite]" />
        
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
          <BrainCircuit className="w-12 h-12 text-white animate-pulse" />
        </div>
      </motion.div>

      {isError ? (
        <div className="text-center">
          <h2 className="text-2xl text-destructive font-bold mb-2">Analysis Failed</h2>
          <p className="text-gray-600 mb-6">{error?.message || "Could not analyze this URL."}</p>
          <button 
            onClick={() => window.location.href = '/'}
            className="text-primary hover:underline"
          >
            Try another URL
          </button>
        </div>
      ) : (
        <div className="space-y-6 w-full max-w-md">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === activeStep;
            const isPast = index < activeStep;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isActive || isPast ? 1 : 0.3, x: 0 }}
                className={`glass-panel p-4 rounded-xl flex items-center gap-4 transition-all duration-500 ${
                  isActive ? "border-primary/30 shadow-md bg-white/90" : "bg-white/50"
                }`}
              >
                <div className={`p-2 rounded-lg ${isActive ? "bg-primary/10 text-primary" : "bg-gray-100 text-gray-400"}`}>
                  {isActive ? <Loader2 className="w-5 h-5 animate-spin" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`font-medium ${isActive ? "text-gray-900" : "text-gray-500"}`}>
                  {step.text}
                </span>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}