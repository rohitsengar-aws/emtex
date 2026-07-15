import { Briefcase, Sparkles } from "lucide-react";

export function ProductNewBadge() {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-emerald-500/50 animate-[fade-in_0.4s_ease-out,pulse_2.2s_ease-in-out_infinite]">
      <Sparkles className="h-3.5 w-3.5 animate-[spin_3s_linear_infinite]" />
      <span>New</span>
    </div>
  );
}

export function JobNewBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-orange-500/40 animate-[fade-in_0.4s_ease-out,pulse_2.4s_ease-in-out_infinite]">
      <Briefcase className="h-3 w-3" />
      Just posted
    </span>
  );
}

export function NewsNewBadge() {
  return (
    <span className="absolute -right-2 -top-2 inline-flex items-center rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md animate-fade-in">
      New
    </span>
  );
}
