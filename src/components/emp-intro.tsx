import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Phase = "gate" | "assemble" | "hold" | "reveal" | "return" | "off";

function introMode(): "full" | "short" | "skip" {
  if (typeof window === "undefined") return "skip";
  const params = new URLSearchParams(window.location.search);
  if (params.get("intro") === "1") return "full";
  if (params.get("intro") === "0") return "skip";
  if (navigator.webdriver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "skip";
  try {
    return window.localStorage.getItem("emp-intro-seen") === "1" ? "short" : "full";
  } catch {
    return "short";
  }
}

export function EmpIntro({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<Phase>("gate");

  useEffect(() => {
    const mode = introMode();
    if (mode === "skip") {
      setPhase("off");
      return;
    }
    try { window.localStorage.setItem("emp-intro-seen", "1"); } catch { /* storage may be unavailable */ }
    setPhase(mode === "short" ? "return" : "assemble");
  }, []);

  useEffect(() => {
    if (phase === "assemble") {
      const t = window.setTimeout(() => setPhase("hold"), 1850);
      return () => window.clearTimeout(t);
    }
    if (phase === "hold") {
      const t = window.setTimeout(() => setPhase("reveal"), 1500);
      return () => window.clearTimeout(t);
    }
    if (phase === "reveal") {
      const t = window.setTimeout(() => setPhase("off"), 1100);
      return () => window.clearTimeout(t);
    }
    if (phase === "return") {
      const t = window.setTimeout(() => setPhase("off"), 1250);
      return () => window.clearTimeout(t);
    }
  }, [phase]);

  const playing = phase !== "off";

  return (
    <div className={cn("emp-root min-h-screen", phase === "reveal" && "emp-root-reveal", phase === "off" && "emp-root-live")}>
      <div className={cn("emp-shell", playing && phase !== "reveal" && "emp-shell-hidden")}>{children}</div>
      {playing ? (
        <div className={cn("emp-intro", phase === "reveal" && "emp-intro-out", phase === "return" && "emp-intro-return")} role="dialog" aria-label="EMP Exclusive introduction">
          <div className="emp-intro-lockup" aria-label="EMP Exclusive, Ideas Into Impact">
            <p className="emp-intro-eyebrow">INDEPENDENT BY NATURE · FRANCISTOWN, BOTSWANA</p>
            <div className="emp-intro-brand"><span>EMP</span><i aria-hidden="true" /></div>
            <p className="emp-intro-exclusive">EXCLUSIVE</p>
            <span className="emp-intro-rule" />
            <p className="emp-intro-tagline">IDEAS INTO IMPACT.</p>
          </div>
          <button type="button" className="emp-intro-skip" onClick={() => setPhase("off")}>Skip intro</button>
        </div>
      ) : null}
    </div>
  );
}

