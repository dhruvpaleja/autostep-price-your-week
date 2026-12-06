import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { TASKS, FIX, price, usd } from "./model.js";
import { Reveal, easeOut } from "./motion.jsx";

function Roll({ value, className = "" }) {
  const mv = useMotionValue(value);
  const txt = useTransform(mv, (v) => "$" + Math.round(v).toLocaleString("en-US"));
  useEffect(() => { const c = animate(mv, value, { duration: 0.7, ease: easeOut }); return () => c.stop(); }, [value]);
  return <motion.span className={`tnum ${className}`}>{txt}</motion.span>;
}

function Slider({ label, value, min, max, step, onChange, fmt }) {
  const p = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between font-mono text-[12.5px]"><span className="text-ash">{label}</span><span className="text-white">{fmt(value)}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} style={{ "--p": `${p}%` }} className="mt-1.5" aria-label={label} />
    </label>
  );
}

export default function Estimator() {
  const [people, setPeople] = useState(10);
  const [salary, setSalary] = useState(95000);
  const [hours, setHours] = useState(TASKS.map((t) => t.h));
  const [open, setOpen] = useState(() => typeof window !== "undefined" && window.innerWidth >= 1024);
  const R = useMemo(() => price({ people, salary, hours }), [people, salary, hours]);
  const max = Math.max(...R.rows.map((r) => r.cost), 1);
  const setH = (i, v) => setHours((h) => h.map((x, j) => (j === i ? v : x)));

  return (
    <section id="price" className="relative border-b border-edge px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1180px]">
        <Reveal className="max-w-[820px]">
          <p className="inline-block border border-edge px-2.5 py-1 font-mono text-[11.5px] uppercase tracking-[0.08em] text-ash">Price your week</p>
          <h2 className="mt-5 text-[clamp(36px,4.8vw,64px)] font-bold leading-[1] tracking-[-0.05em]">A number before the demo.</h2>
          <p className="mt-5 max-w-[600px] font-mono text-[15px] leading-[1.6] text-white/75">Today the only way to see a dollar figure is to book a call. Move the sliders to get a rough one now. Autostep's real number comes from what your team actually does.</p>
        </Reveal>

        <div className="mt-12 grid gap-px bg-edge lg:grid-cols-[.9fr_1.1fr]">
          {/* inputs */}
          <div className="bg-coal p-5 sm:p-7">
            <div className="grid gap-6">
              <Slider label="People on the team" value={people} min={2} max={200} step={1} onChange={setPeople} fmt={(v) => v} />
              <Slider label="Loaded cost per person, a year" value={salary} min={40000} max={250000} step={5000} onChange={setSalary} fmt={(v) => usd(v)} />
            </div>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-8 flex w-full items-center justify-between border-t border-edge pt-5 text-left font-mono text-[13px] text-white">
              <span>Hours a week, per person, on each task <span className="text-ash">({R.hrs.toFixed(1)} h total)</span></span>
              <motion.span animate={{ rotate: open ? 45 : 0 }} className="text-[18px] leading-none text-teal">+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: easeOut }} className="overflow-hidden">
                  <div className="grid gap-4 pt-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {TASKS.map((t, i) => <Slider key={t.name} label={t.name} value={hours[i]} min={0} max={12} step={0.5} onChange={(v) => setH(i, v)} fmt={(v) => `${v} h`} />)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="mt-6 font-mono text-[11.5px] leading-[1.6] text-mute">Starting hours and take-back shares are rough defaults for a knowledge team, not measurements. Cost = people × hours × (loaded cost ÷ 2,080) × 52.</p>
          </div>

          {/* result */}
          <div className="bg-black p-5 sm:p-7" aria-live="polite">
            <div className="grid gap-6 border-b border-edge pb-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[12px] text-ash">These tasks cost a year</p>
                <p className="mt-1 text-[clamp(34px,4vw,48px)] font-bold tracking-[-0.04em] text-cost"><Roll value={R.total} /></p>
              </div>
              <div>
                <p className="font-mono text-[12px] text-ash">Roughly recoverable</p>
                <p className="mt-1 text-[clamp(34px,4vw,48px)] font-bold tracking-[-0.04em] text-white"><Roll value={R.back} /></p>
                <p className="font-mono text-[12px] text-ash">{(R.hrsBack * people).toFixed(0)} hours a week across the team</p>
              </div>
            </div>
            <p className="mt-5 font-mono text-[12px] text-ash">Fix first: ranked by dollars back × how easy the fix is</p>
            <motion.ol layout className="mt-3 grid gap-1">
              <AnimatePresence initial={false}>
                {R.rows.map((r, k) => (
                  <motion.li key={r.name} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: easeOut }}
                    className="group grid grid-cols-[22px_1fr_auto] items-center gap-3 border border-transparent px-2 py-2 transition hover:border-edge hover:bg-panel">
                    <span className="font-mono text-[12px] text-mute">{String(k + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 text-[14.5px] font-medium">{r.name}
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.06em]" style={{ color: FIX[r.fix].color }}>{FIX[r.fix].label}</span>
                      </span>
                      <span className="relative mt-1.5 block h-[3px] bg-[#1c1c1c]">
                        <motion.span className="absolute inset-y-0 left-0 bg-[#3a1215]" animate={{ width: `${(r.cost / max) * 100}%` }} transition={{ duration: 0.6, ease: easeOut }} />
                        <motion.span className="absolute inset-y-0 left-0" style={{ background: FIX[r.fix].color }} animate={{ width: `${(r.back / max) * 100}%` }} transition={{ duration: 0.6, ease: easeOut }} />
                      </span>
                      <span className="mt-1 block font-mono text-[11.5px] text-mute opacity-0 transition group-hover:opacity-100 max-sm:opacity-100">{r.why}</span>
                    </span>
                    <span className="text-right font-mono text-[12.5px]"><span className="text-cost">{usd(r.cost)}</span><span className="block text-ash">{usd(r.back)} back</span></span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ol>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-edge pt-5">
              <a href="https://calendly.com/aidan_/autostep" className="bg-white px-5 py-3 text-[14px] font-medium text-black transition hover:bg-white/90">Get the measured version</a>
              <span className="font-mono text-[12px] text-ash">Sometimes the best agent is no agent.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
