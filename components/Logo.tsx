export default function Logo({ light=false }: { light?: boolean }) {
  return <div className="flex items-center gap-2.5">
    <div className="grid h-10 w-10 place-items-center rounded-xl bg-blue text-white font-black text-xl shadow-md">R</div>
    <div><div className={`text-[19px] font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>RAHABA</div><div className={`-mt-1 text-[9px] font-bold tracking-[.22em] ${light ? "text-slate-300" : "text-slate-400"}`}>LEARN · SHARE · GROW</div></div>
  </div>;
}
