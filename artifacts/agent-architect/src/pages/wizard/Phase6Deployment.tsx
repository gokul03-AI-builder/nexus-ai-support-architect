import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Link } from "wouter";
import { Code2, Terminal, Slack, MessageCircle } from "lucide-react";

interface Props {
  agentId: string;
}

export function Phase6Deployment({ agentId }: Props) {
  const snippet = `<script>
  window.AGENT_ARCHITECT_CONFIG = {
    agentId: "${agentId}",
    theme: "light"
  };
</script>
<script src="https://cdn.architect.ai/widget.js" async></script>`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-4xl mx-auto text-center"
    >
      <div className="w-20 h-20 mx-auto bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-8">
        <CheckIcon className="w-10 h-10 text-white" />
      </div>

      <h2 className="text-4xl font-bold text-gray-900 mb-4">Agent Deployed!</h2>
      <p className="text-gray-600 text-lg mb-12">Your AI support agent is ready to integrate with your platforms.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 text-left">
        <GlassCard className="border-primary/20 shadow-md bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Code2 className="w-24 h-24 text-gray-900" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2 mb-4 relative z-10">
            <Terminal className="w-5 h-5 text-primary" />
            Website Widget
          </h3>
          <p className="text-gray-600 text-sm mb-4 relative z-10">Copy and paste this snippet into your website's <code>&lt;head&gt;</code> tag.</p>
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 font-mono text-sm text-emerald-700 overflow-x-auto relative group z-10">
            <pre>{snippet}</pre>
            <button className="absolute top-2 right-2 px-3 py-1 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => navigator.clipboard.writeText(snippet)}>Copy</button>
          </div>
        </GlassCard>

        <div className="flex flex-col gap-6">
          <GlassCard hoverable className="flex items-center gap-4 group bg-white">
            <div className="p-3 rounded-lg bg-[#4A154B]/10 text-[#E01E5A] group-hover:bg-[#4A154B]/20 transition-colors">
              <Slack className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-gray-900 font-medium">Add to Slack</h4>
              <p className="text-gray-500 text-sm">Deploy as an internal support bot</p>
            </div>
          </GlassCard>

          <GlassCard hoverable className="flex items-center gap-4 group bg-white">
            <div className="p-3 rounded-lg bg-emerald-100 text-emerald-600 group-hover:bg-emerald-200 transition-colors">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-gray-900 font-medium">WhatsApp Integration</h4>
              <p className="text-gray-500 text-sm">Connect via WhatsApp Business API</p>
            </div>
          </GlassCard>
        </div>
      </div>

      <Link href="/dashboard">
        <GlowingButton className="mx-auto">
          Go to Dashboard
        </GlowingButton>
      </Link>
    </motion.div>
  );
}

function CheckIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}