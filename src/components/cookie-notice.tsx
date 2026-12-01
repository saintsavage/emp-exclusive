import { useEffect, useState } from "react";

const CONSENT_KEY = "emp_privacy_preferences_v1";

type Preferences = { essential: true; analytics: boolean; updatedAt: string };

export function readPrivacyPreferences(): Preferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<Preferences>;
    if (value.essential !== true || typeof value.analytics !== "boolean") return null;
    return { essential: true, analytics: value.analytics, updatedAt: value.updatedAt ?? "" };
  } catch {
    return null;
  }
}

function savePreferences(analytics: boolean) {
  const value: Preferences = { essential: true, analytics, updatedAt: new Date().toISOString() };
  window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  window.dispatchEvent(new Event("emp-privacy-preferences"));
}

export function CookieNotice() {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const current = readPrivacyPreferences();
    if (current) setAnalytics(current.analytics);
    else setVisible(true);
    const reopen = () => setVisible(true);
    window.addEventListener("emp-open-privacy-preferences", reopen);
    return () => window.removeEventListener("emp-open-privacy-preferences", reopen);
  }, []);

  if (!visible) return null;

  return (
    <aside role="region" aria-labelledby="emp-cookie-title" aria-describedby="emp-cookie-description" className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl border border-white/15 bg-[#111113] p-5 text-white shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e66a6a]">Your privacy matters</p>
          <h2 id="emp-cookie-title" className="mt-2 font-display text-2xl">Cookie preferences</h2>
          <p id="emp-cookie-description" className="mt-2 max-w-2xl text-xs leading-6 text-white/65">EMP uses essential browser storage for site features. Optional analytics help us count visits using a random browser identifier. No advertising cookies are intentionally used.</p>
          <a href="/legal#cookies" className="mt-2 inline-block text-xs text-white underline underline-offset-4">Read our cookie policy</a>
        </div>
        <button type="button" aria-label="Close cookie preferences" onClick={() => setVisible(false)} className="min-h-11 min-w-11 text-xl text-white/70 hover:text-white" >×</button>
      </div>
      {settingsOpen ? <label className="mt-4 flex items-center gap-3 border-t border-white/10 pt-4 text-xs"><input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} /> Allow optional first-party analytics</label> : null}
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={() => { savePreferences(false); setVisible(false); }} className="min-h-10 border border-white/25 px-4 text-xs font-semibold hover:bg-white/10">Essential only</button>
        <button type="button" onClick={() => { savePreferences(true); setVisible(false); }} className="min-h-10 bg-white px-4 text-xs font-bold text-black hover:bg-[#e34242] hover:text-white">Allow analytics</button>
        <button type="button" onClick={() => settingsOpen ? (savePreferences(analytics), setVisible(false)) : setSettingsOpen(true)} className="min-h-10 px-3 text-xs text-white/65 underline underline-offset-4">{settingsOpen ? "Save preferences" : "Customise"}</button>
      </div>
    </aside>
  );
}
