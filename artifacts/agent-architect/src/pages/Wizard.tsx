import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { AnimatePresence } from "framer-motion";
import { Phase1Discovery } from "./wizard/Phase1Discovery";
import { Phase2Understanding } from "./wizard/Phase2Understanding";
import { Phase3Blueprint } from "./wizard/Phase3Blueprint";
import { Phase4Personality } from "./wizard/Phase4Personality";
import { Phase5Simulation } from "./wizard/Phase5Simulation";
import { Phase6Deployment } from "./wizard/Phase6Deployment";
import { useCreateAgent } from "@workspace/api-client-react";
import type { AnalyzeResult, CreateAgentRequest } from "@workspace/api-client-react/src/generated/api.schemas";

export default function Wizard() {
  const [location] = useLocation();
  const [phase, setPhase] = useState(1);
  
  // State to accumulate data across phases
  const [url, setUrl] = useState("");
  const [analysisData, setAnalysisData] = useState<Partial<AnalyzeResult>>({});
  const [createdAgentId, setCreatedAgentId] = useState<string | null>(null);

  const { mutate: createAgent, isPending: isCreating } = useCreateAgent();

  useEffect(() => {
    // Extract URL from query params
    const params = new URLSearchParams(window.location.search);
    const targetUrl = params.get('url');
    if (targetUrl) {
      setUrl(targetUrl);
    } else {
      window.location.href = '/'; // Redirect if no URL
    }
  }, []);

  const handlePhase1Complete = (data: AnalyzeResult) => {
    setAnalysisData(data);
    setPhase(2);
  };

  const handlePhase2Complete = (data: Partial<AnalyzeResult>) => {
    setAnalysisData(prev => ({ ...prev, ...data }));
    setPhase(3);
  };

  const handlePhase3Complete = (data: Partial<AnalyzeResult>) => {
    setAnalysisData(prev => ({ ...prev, ...data }));
    setPhase(4);
  };

  const handlePhase4Complete = (config: any) => {
    // Construct final payload and call API
    const payload: CreateAgentRequest = {
      name: `${analysisData.companyName || 'Unknown'} Support`,
      websiteUrl: url,
      companyName: analysisData.companyName || '',
      industry: analysisData.industry || '',
      capabilities: analysisData.suggestedCapabilities || [],
      escalationRules: analysisData.suggestedEscalations || [],
      supportTopics: analysisData.supportTopics || [],
      tone: config.tone,
      responseLength: config.length,
      escalationThreshold: config.threshold
    };

    createAgent({ data: payload }, {
      onSuccess: (agent) => {
        setCreatedAgentId(agent.id);
        setPhase(5);
      },
      onError: (err) => {
        console.error("Failed to create agent", err);
        alert("Failed to create agent. Check console.");
      }
    });
  };

  // Background and wrapper layout
  return (
    <div className="min-h-screen flex flex-col relative pt-20 pb-10 px-4">
      {/* Background */}
      <div className="fixed inset-0 z-[-1] bg-[#f8f9ff]">
         <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="" 
          className="w-full h-full object-cover opacity-5 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-white/60 backdrop-blur-3xl" />
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xl mx-auto mb-12 relative z-10">
        <div className="flex justify-between mb-2">
          {[1,2,3,4,5,6].map(step => (
            <div key={step} className={`w-3 h-3 rounded-full transition-all duration-500 ${
              phase >= step ? 'bg-primary shadow-[0_0_10px_rgba(124,58,237,0.4)]' : 'bg-gray-200'
            }`} />
          ))}
        </div>
        <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-700 ease-out"
            style={{ width: `${((phase - 1) / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Phase Content Container */}
      <div className="flex-1 flex flex-col justify-center relative z-10">
        <AnimatePresence mode="wait">
          {phase === 1 && <Phase1Discovery key="p1" url={url} onComplete={handlePhase1Complete} />}
          {phase === 2 && <Phase2Understanding key="p2" data={analysisData as AnalyzeResult} onNext={handlePhase2Complete} onBack={() => setPhase(1)} />}
          {phase === 3 && <Phase3Blueprint key="p3" data={analysisData} onNext={handlePhase3Complete} onBack={() => setPhase(2)} />}
          {phase === 4 && <Phase4Personality key="p4" onNext={handlePhase4Complete} onBack={() => setPhase(3)} isCreating={isCreating} />}
          {phase === 5 && createdAgentId && <Phase5Simulation key="p5" agentId={createdAgentId} onNext={() => setPhase(6)} />}
          {phase === 6 && createdAgentId && <Phase6Deployment key="p6" agentId={createdAgentId} />}
        </AnimatePresence>
      </div>
    </div>
  );
}