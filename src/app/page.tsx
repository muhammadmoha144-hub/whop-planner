"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [status, setStatus] = useState<"loading" | "denied" | "error" | "ready">("loading");
  const [html, setHtml] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadPlanner() {
      try {
        const res = await fetch("/api/gate", { cache: "no-store" });
        if (res.status === 401 || res.status === 403) {
          if (!cancelled) setStatus("denied");
          return;
        }
        if (!res.ok) {
          if (!cancelled) setStatus("error");
          return;
        }
        const text = await res.text();
        if (!cancelled) {
          setHtml(text);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }

    loadPlanner();
    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 text-sm">
        Checking your Whop access...
      </main>
    );
  }

  if (status === "denied") {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-2">
          <h1 className="text-xl font-semibold">Open inside Whop</h1>
          <p className="text-sm opacity-80">
            This planner is gated to active Whop members. Launch it from your Whop product page.
          </p>
        </div>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="min-h-screen flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-2">
          <h1 className="text-xl font-semibold">Couldn't load planner</h1>
          <p className="text-sm opacity-80">Refresh the page or contact support if this keeps happening.</p>
        </div>
      </main>
    );
  }

  return <iframe title="14-Day Active Recall Planner" srcDoc={html} className="w-full h-screen border-0" />;
}