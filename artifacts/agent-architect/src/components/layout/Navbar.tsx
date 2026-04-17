import { Link } from "wouter";
import { Bot, LayoutDashboard } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-gray-200/50 rounded-none px-6 py-4 flex items-center justify-between shadow-sm">
      <Link href="/" className="flex items-center gap-2 text-gray-900 hover:opacity-80 transition-opacity cursor-pointer">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-sm">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <span className="font-display font-bold text-xl tracking-wide">Nex<span className="text-primary">us</span></span>
      </Link>
      
      <div className="flex items-center gap-6">
        <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2">
          <LayoutDashboard className="w-4 h-4" />
          Control Panel
        </Link>
        <Link href="/">
          <div className="px-4 py-2 rounded-lg bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors text-sm font-medium text-gray-700 cursor-pointer shadow-sm">
            New Agent
          </div>
        </Link>
      </div>
    </nav>
  );
}