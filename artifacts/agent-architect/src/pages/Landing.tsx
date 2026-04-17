import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Sparkles } from "lucide-react";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Navbar } from "@/components/layout/Navbar";

export default function Landing() {
  const [url, setUrl] = useState("");
  const [, setLocation] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    // Simple URL formatting
    let formattedUrl = url;
    if (!formattedUrl.startsWith('http')) {
      formattedUrl = `https://${formattedUrl}`;
    }
    
    // Navigate to wizard with URL in query params
    setLocation(`/build?url=${encodeURIComponent(formattedUrl)}`);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-[#f8f9ff]">
      <Navbar />
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Hero abstract background" 
          className="w-full h-full object-cover opacity-10 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/80 to-white" />
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center w-full">
      <div className="w-full max-w-4xl px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-primary/20 text-primary mb-8 bg-white/80 shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium">The future of customer support</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 leading-tight"
        >
          Give us your website.<br />
          We'll design <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">your agent.</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-gray-600 max-w-2xl mb-12"
        >
          Our AI crawls your company website, understands your product, and automatically architects a deeply integrated support persona in seconds.
        </motion.p>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          onSubmit={handleSubmit}
          className="w-full max-w-2xl relative"
        >
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
            <Globe className="h-6 w-6 text-gray-400" />
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="e.g. stripe.com"
            className="w-full pl-16 pr-40 py-5 rounded-2xl bg-white border border-gray-200 text-gray-900 text-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all duration-300 placeholder:text-gray-400"
            required
          />
          <div className="absolute inset-y-0 right-2 flex items-center">
            <GlowingButton type="submit" className="py-3 px-6 rounded-xl">
              Build Agent
              <ArrowRight className="w-5 h-5 ml-1" />
            </GlowingButton>
          </div>
        </motion.form>
      </div>
      </div>
    </div>
  );
}