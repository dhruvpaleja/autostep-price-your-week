import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { TASKS, price, usd } from "./model.js";
import { easeOut } from "./motion.jsx";

const DEF = price({ people: 10, salary: 95000, hours: TASKS.map((t) => t.h) });
const ROT = DEF.rows.slice(0, 6);

function Word({ text }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span key={text} className="inline-flex whitespace-pre" initial="hidden" animate="show" exit="exit">
        {text.split("").map((ch, k) => (
          <motion.span key={k} className="inline-block whitespace-pre"
            variants={{ hidden: { y: "105%", opacity: 0, filter: "blur(6px)" }, show: { y: 0, opacity: 1, filter: "blur(0px)" }, exit: { y: "-105%", opacity: 0, filter: "blur(6px)", transition: { duration: 0.24, delay: k * 0.006, ease: "easeIn" } } }}
            transition={{ duration: 0.55, delay: k * 0.02, ease: easeOut }}>{ch}</motion.span>
        ))}
      </motion.span>
    </AnimatePresence>
  );
}

export default function Hero() {
  const [i, setI] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % ROT.length), 2600);
    return () => clearInterval(t);
  }, []);
  const r = ROT[i];
  return (
    <section ref={ref} id="top" className="grain relative overflow-hidden border-b border-edge pb-20 pt-[128px] sm:pb-28 sm:pt-[170px]">
      <motion.div style={{ y: glowY }} className="absolute inset-0"><div className="glow" data-anim /></motion.div>
      <motion.div style={{ y: textY }} className="relative mx-auto max-w-[1180px] px-5 text-center sm:px-8">
        <p className="rise mx-auto inline-flex items-center gap-2 border border-edge bg-black/60 px-3 py-1.5 font-mono text-[12px] text-ash backdrop-blur">
          Backed by <img src="./media/YC.png" alt="Y Combinator" className="h-4 w-auto" /> + <img src="./media/Neo.png" alt="Neo" className="h-4 w-auto" />
        </p>
        <h1 className="rise mt-7 text-[clamp(44px,7vw,100px)] font-bold leading-[0.98] tracking-[-0.05em]" style={{ animationDelay: ".06s" }}>
          <span className="block">See what</span>
          <span className="relative block h-[1.08em] overflow-hidden whitespace-nowrap text-teal" aria-live="polite"><Word text={r.name.toLowerCase()} /></span>
          <span className="block">costs you.</span>
        </h1>
        <div className="rise mt-7 flex justify-center" style={{ animationDelay: ".14s" }}>
          <div className="flex items-center gap-3 border border-edge bg-black/70 px-4 py-2.5 font-mono text-[13px] backdrop-blur sm:text-[14px]">
            <span className="text-ash">10 people ·</span>
            <span className="relative inline-flex h-[1.3em] min-w-[7.2ch] overflow-hidden text-cost">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={i} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.45, ease: easeOut }}>{usd(r.cost)}/yr</motion.span>
              </AnimatePresence>
            </span>
            <span className="hidden text-ash sm:inline">· about <span className="text-white">{usd(r.back)}</span> to take back</span>
          </div>
        </div>
        <p className="rise mx-auto mt-7 max-w-[640px] font-mono text-[15px] leading-[1.6] text-white/85 sm:text-[17px]" style={{ animationDelay: ".2s" }}>
          Autostep uncovers repetitive tasks ready for AI and their hidden cost. Then finds or builds the right agent or process change.
        </p>
        <div className="rise mx-auto mt-9 grid max-w-[420px] gap-3 sm:flex sm:max-w-none sm:justify-center" style={{ animationDelay: ".28s" }}>
          <a href="#price" className="flex h-[52px] items-center justify-center bg-white px-7 text-[15px] font-medium text-black transition hover:bg-white/90 active:scale-[.98]">Price your team's week</a>
          <a href="https://calendly.com/aidan_/autostep" className="flex h-[52px] items-center justify-center border border-white/30 px-7 text-[15px] font-medium text-white transition hover:bg-white/10 active:scale-[.98]">Book a Demo</a>
        </div>
        <p className="rise mt-6 font-mono text-[13px] text-ash" style={{ animationDelay: ".34s" }}>Even the smallest team we've worked with uncovered <span className="text-cost">$100K+</span> in operational waste with 10 people.</p>
      </motion.div>
    </section>
  );
}
