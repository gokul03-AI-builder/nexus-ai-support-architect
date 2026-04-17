import { useListAgents, useDeleteAgent } from "@workspace/api-client-react";
import { Link } from "wouter";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowingButton } from "@/components/ui/GlowingButton";
import { Bot, MoreVertical, Trash2, Edit, Activity, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: agents, isLoading, refetch } = useListAgents();
  const { mutate: deleteAgent } = useDeleteAgent();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this agent?")) {
      deleteAgent({ id }, {
        onSuccess: () => refetch()
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9ff]">
      <Navbar />
      
      <main className="pt-24 pb-12 px-6 max-w-7xl mx-auto relative z-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Control Panel</h1>
            <p className="text-gray-600">Manage and monitor your AI support agents.</p>
          </div>
          <Link href="/">
            <GlowingButton>Create New Agent</GlowingButton>
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3].map(i => (
              <GlassCard key={i} className="h-64 animate-pulse bg-gray-100" />
            ))}
          </div>
        ) : agents?.length === 0 ? (
          <GlassCard className="text-center py-20 border-dashed border-gray-300 bg-white">
            <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No agents yet</h3>
            <p className="text-gray-500 mb-6">Build your first AI support agent to get started.</p>
            <Link href="/">
              <GlowingButton variant="secondary">Get Started</GlowingButton>
            </Link>
          </GlassCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents?.map(agent => (
              <GlassCard key={agent.id} className="flex flex-col group relative overflow-hidden bg-white">
                {/* Active glow */}
                {agent.status === 'active' && (
                  <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-100 rounded-full blur-3xl" />
                )}
                
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/80 to-accent/80 p-[1px] shadow-sm">
                      <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                        <Bot className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg leading-tight">{agent.name}</h3>
                      <p className="text-gray-500 text-sm truncate max-w-[150px]">{agent.websiteUrl}</p>
                    </div>
                  </div>
                  
                  <div className="relative group/menu">
                    <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                    <div className="absolute right-0 mt-2 w-40 glass-panel bg-white border border-gray-200 rounded-xl opacity-0 invisible group-hover/menu:opacity-100 group-hover/menu:visible transition-all flex flex-col overflow-hidden z-20 shadow-lg">
                      <button className="flex items-center gap-2 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">
                        <Edit className="w-4 h-4" /> Edit Config
                      </button>
                      <button 
                        onClick={() => handleDelete(agent.id)}
                        className="flex items-center gap-2 px-4 py-3 text-sm text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" /> Delete Agent
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                      <MessageSquare className="w-3 h-3" /> Conversations
                    </div>
                    <div className="text-xl font-semibold text-gray-900">{agent.conversationsCount || 0}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-2 text-gray-500 text-xs mb-1">
                      <Activity className="w-3 h-3" /> Status
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${agent.status === 'active' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-amber-500'}`} />
                      <span className="text-sm font-medium text-gray-900 capitalize">{agent.status}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs text-gray-400">Created {agent.createdAt ? new Date(agent.createdAt).toLocaleDateString() : 'recently'}</span>
                  <Link href={`/dashboard/${agent.id}/simulator`}>
                    <button className="text-sm font-medium text-accent hover:text-primary transition-colors">
                      Open Panel
                    </button>
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}