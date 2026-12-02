"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Bot, BookOpen, ClipboardList, CalendarDays, Timer, Users, GraduationCap, Wrench, Settings, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
const links = [
  ["Overview","/dashboard",LayoutDashboard],["AI Study Assistant","/ai-tutor",Bot],["Notes Library","/notes",BookOpen],["Exams & Quizzes","/exams",ClipboardList],["Study Planner","/planner",CalendarDays],["Focus Room","/focus",Timer],["Community","/community",Users],["Scholarships","/scholarships",GraduationCap],["Student Tools","/tools",Wrench]
] as const;
export default function Sidebar() {
 const path=usePathname();
 return <aside className="hidden lg:flex fixed inset-y-0 left-0 z-30 w-[258px] flex-col border-r border-slate-200 bg-white px-5 py-6">
  <Link href="/"><Logo/></Link>
  <div className="mt-9 mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Workspace</div>
  <nav className="space-y-1">{links.map(([label,href,Icon])=><Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition ${path===href ? "bg-blue text-white shadow-md shadow-blue/20" : "text-slate-600 hover:bg-slate-50 hover:text-ink"}`}><Icon size={17}/>{label}</Link>)}</nav>
  <div className="mt-auto space-y-2">
   <Link href="/admin" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50"><ShieldCheck size={17}/> Admin area</Link>
   <div className="rounded-2xl bg-[#111D35] p-4 text-white"><div className="text-sm font-bold">Keep your momentum.</div><p className="mt-1 text-xs leading-5 text-slate-300">Small focused sessions build remarkable progress.</p><Link href="/focus" className="mt-3 inline-block text-xs font-bold text-blue-200">Start focusing →</Link></div>
   <Link href="/settings" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50"><Settings size={17}/> Settings</Link>
  </div>
 </aside>
}
