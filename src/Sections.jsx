import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TASKS } from "./model.js";
import { Reveal, easeOut } from "./motion.jsx";

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 30));
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-white px-4 py-1.5 text-center font-mono text-[11.5px] text-black">Concept by Dhruv Paleja · not Autostep's official site</div>
      <motion.nav animate={{ backgroundColor: solid ? "rgba(0,0,0,0.82)" : "rgba(0,0,0,0)", borderColor: solid ? "#262626" : "rgba(38,38,38,0)" }} className="border-b backdrop-blur-[12px]">
        <div className="mx-auto flex h-[60px] max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5"><img src="./media/autostep-logo.png" alt="" className="h-5 w-auto" /><span className="text-[17px] font-semibold tracking-[-0.02em]">Autostep</span></a>
          <div className="flex items-center gap-1 text-[14px]">
            <a href="#product" className="hidden px-3 py-2 text-ash transition hover:text-white md:block">Product</a>
            <a href="#price" className="hidden px-3 py-2 text-ash transition hover:text-white md:block">Pricing</a>
            <a href="#how" className="hidden px-3 py-2 text-ash transition hover:text-white md:block">How it works</a>
            <a href="https://calendly.com/aidan_/autostep" className="ml-2 bg-white px-4 py-2 font-medium text-black transition hover:bg-white/90">Book a Demo</a>
          </div>
        </div>
      </motion.nav>
    </header>
  );
}

export function Product() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const rot = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const sc = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const row = [...TASKS, ...TASKS];
  return (
    <section id="product" className="relative overflow-hidden border-b border-edge pb-20 pt-16 sm:pb-28">
      <div className="text-center font-mono text-[13px] text-teal">Stop wasting time on</div>
      <div className="marquee mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="track flex w-max gap-3 pl-3" style={{ animation: "ticker 45s linear infinite" }}>
          {row.map((t, k) => <span key={k} className="shrink-0 border border-edge bg-coal px-4 py-2.5 text-[14px] text-white/90 transition hover:border-teal hover:text-teal">{t.name}</span>)}
        </div>
      </div>
      <div ref={ref} className="mx-auto mt-16 max-w-[1180px] px-5 [perspective:1400px] sm:px-8">
        <motion.div style={{ rotateX: rot, scale: sc }} className="origin-top overflow-hidden border border-edge bg-coal shadow-[0_60px_120px_-40px_rgba(47,167,201,.35)]">
          <div className="flex items-center gap-2 border-b border-edge px-4 py-2.5">
            {["#3a3a3a", "#3a3a3a", "#3a3a3a"].map((c, k) => <span key={k} className="h-2.5 w-2.5 rounded-full" style={{ background: c }} />)}
            <span className="ml-3 font-mono text-[12px] text-mute">Autostep · Patterns</span>
          </div>
          <img src="./media/tasks.png" alt="Autostep's Patterns view: tasks ranked by yearly cost, with duplicated work flagged" className="block w-full" />
        </motion.div>
        <Reveal className="mt-8 grid gap-6 sm:grid-cols-[1fr_1.4fr] sm:items-end">
          <h2 className="text-[clamp(30px,3.4vw,46px)] font-bold leading-[1.02] tracking-[-0.045em]">Every task, priced in real dollars.</h2>
          <p className="font-mono text-[14.5px] leading-[1.65] text-white/70">Three-way invoice matching at $27,310 a year, flagged as overlapping with vendor payment reconciliation in Operations. That's the view the hero promises: see every process by department, role and task, ranked by dollar impact and ease of fix.</p>
        </Reveal>
      </div>
    </section>
  );
}

const STEPS = [
  { n: "1", h: "Install", p: "A desktop install across your company. No interviews, no consultants, no integrations." },
  { n: "2", h: "Discover", p: "Autostep sees how work really happens and surfaces every process, priced in real dollars and ranked by impact." },
  { n: "3", h: "Act", p: "Process improvements and automation recommendations, deployed into the tools you already use and measured against a baseline." },
];
function Step({ s, active, onActive }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => { if (inView) onActive(s.n); }, [inView]);
  return (
    <motion.div ref={ref} animate={{ opacity: active ? 1 : 0.35 }} transition={{ duration: 0.5, ease: easeOut }} className="border-t border-edge py-10 lg:min-h-[38vh]">
      <p className="font-mono text-[13px] text-teal">{s.n}</p>
      <h3 className="mt-3 text-[clamp(32px,3.6vw,52px)] font-bold leading-[1] tracking-[-0.05em]">{s.h}</h3>
      <p className="mt-4 max-w-[440px] font-mono text-[14.5px] leading-[1.65] text-white/70">{s.p}</p>
    </motion.div>
  );
}
export function How() {
  const [a, setA] = useState("1");
  return (
    <section id="how" className="border-b border-edge px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div>{STEPS.map((s) => <Step key={s.n} s={s} active={a === s.n} onActive={setA} />)}</div>
        <div className="lg:sticky lg:top-[130px] lg:h-fit">
          <Reveal>
            <div className="overflow-hidden border border-edge bg-coal">
              <div className="flex items-center justify-between border-b border-edge px-4 py-2.5 font-mono text-[12px] text-mute"><span>Autostep · Builder</span><span className="text-teal">step {a} of 3</span></div>
              <img src="./media/recs.png" alt="Autostep's Builder view: recommendations with expected savings" className="block w-full" />
            </div>
            <p className="mt-4 font-mono text-[12.5px] text-ash">Turn it off any time. You control access.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="grain relative overflow-hidden px-5 pb-14 pt-28 sm:px-8 sm:pt-40">
      <div className="glow opacity-70" data-anim />
      <div className="relative mx-auto max-w-[1180px]">
        <Reveal>
          <h2 className="max-w-[900px] text-[clamp(42px,6.4vw,96px)] font-bold leading-[0.96] tracking-[-0.055em]">The slider is a guess. Autostep measures it.</h2>
          <div className="mt-10 grid max-w-[420px] gap-3 sm:flex sm:max-w-none">
            <a href="https://calendly.com/aidan_/autostep" className="flex h-[52px] items-center justify-center bg-white px-7 text-[15px] font-medium text-black transition hover:bg-white/90">Book a Demo</a>
            <a href="#price" className="flex h-[52px] items-center justify-center border border-white/30 px-7 text-[15px] font-medium transition hover:bg-white/10">Run the numbers again</a>
          </div>
        </Reveal>
        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 font-mono text-[12px] text-white/55 sm:flex-row">
          <span>Raise humanity's starting point with every act of work.</span>
          <span className="max-w-[560px] sm:text-right">A concept rebuild of autostep.ai by Dhruv Paleja, not affiliated with Autostep. Logo and product screenshots are Autostep's own; the estimator's defaults are rough, not measured.</span>
        </div>
      </div>
    </section>
  );
}
