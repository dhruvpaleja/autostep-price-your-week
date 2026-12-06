// The 12 tasks from autostep.ai's own "Stop wasting time on" ticker.
// h: default hours a week per person; share: part an agent, process change or better software could take back;
// ease: how easy that fix usually is (0-1); fix: the kind of fix; why: one line on the call.
export const TASKS = [
  { name: "Creating reports", h: 2, share: 0.6, ease: 0.9, fix: "agent", why: "Templated, recurring and easy to review." },
  { name: "Email", h: 4, share: 0.25, ease: 0.6, fix: "agent", why: "Drafts and triage. People still press send." },
  { name: "Research", h: 2, share: 0.45, ease: 0.7, fix: "agent", why: "Sources can be cited and checked." },
  { name: "Meetings", h: 4, share: 0.3, ease: 0.8, fix: "process", why: "Cut or shorten the recurring ones." },
  { name: "Data entry", h: 1.5, share: 0.75, ease: 0.9, fix: "agent", why: "Structured in, structured out." },
  { name: "Support emails", h: 1, share: 0.55, ease: 0.75, fix: "agent", why: "Known answers, clear escalation." },
  { name: "Document writing", h: 1.5, share: 0.35, ease: 0.6, fix: "agent", why: "First drafts from your own templates." },
  { name: "Drafting PowerPoints", h: 1, share: 0.4, ease: 0.6, fix: "agent", why: "Decks built from reports you already have." },
  { name: "Admin work", h: 1.5, share: 0.35, ease: 0.85, fix: "process", why: "Drop the approvals nobody reads." },
  { name: "Forms", h: 0.5, share: 0.6, ease: 0.85, fix: "software", why: "A tool you already pay for does it." },
  { name: "Spreadsheets", h: 2, share: 0.4, ease: 0.7, fix: "software", why: "Move it into one shared system of record." },
  { name: "Cold calls", h: 0, share: 0.2, ease: 0.4, fix: "none", why: "Keep it human. The prep can be automated." },
];

export const FIX = {
  agent: { label: "Agent", color: "#2fa7c9" },
  process: { label: "Process change", color: "#f99c00" },
  software: { label: "Right software", color: "#476cff" },
  none: { label: "No agent", color: "#a1a1a1" },
};

export function price({ people, salary, hours }) {
  const hourly = salary / 2080;
  const rows = TASKS.map((t, i) => {
    const cost = people * hours[i] * hourly * 52;
    const back = cost * t.share;
    return { ...t, i, hours: hours[i], cost, back, score: back * t.ease };
  });
  const live = rows.filter((r) => r.cost > 0).sort((a, b) => b.score - a.score);
  const total = rows.reduce((s, r) => s + r.cost, 0);
  const back = rows.reduce((s, r) => s + r.back, 0);
  const hrs = hours.reduce((s, h) => s + h, 0);
  const hrsBack = rows.reduce((s, r) => s + r.hours * r.share, 0);
  return { rows: live, total, back, hrs, hrsBack };
}

export const usd = (n) => (n >= 1e6 ? `$${(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}K` : `$${Math.round(n)}`);
