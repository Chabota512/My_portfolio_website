import { useEffect, useRef } from "react";

function getDeviceType(): string {
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function getSessionId(): string {
  const key = "cm_session_id";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    sessionStorage.setItem(key, id);
  }
  return id;
}

function send(payload: Record<string, unknown>) {
  const base = (import.meta.env.BASE_URL as string)?.replace(/\/$/, "") ?? "";
  const body = JSON.stringify({ ...payload, "Content-Type": undefined });
  const url = `${base}/api/analytics/event`;
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      navigator.sendBeacon(url, blob);
    } else {
      fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // silently ignore tracking errors
    void body;
  }
}

/* Matches actual section element IDs used in the portfolio */
const SECTION_IDS = [
  "hero",
  "expertise",
  "projects",
  "explorations",
  "skills",
  "achievements",
  "about",
  "analyzer",
  "contact",
];

export function useAnalytics() {
  const startTime = useRef(Date.now());
  const sentSections = useRef(new Set<string>());
  const sessionId = useRef(getSessionId());

  useEffect(() => {
    const sid = sessionId.current;
    const deviceType = getDeviceType();
    const referrer = document.referrer
      ? (() => {
          try { return new URL(document.referrer).hostname; }
          catch { return document.referrer; }
        })()
      : "direct";

    send({ eventType: "page_view", sessionId: sid, referrer, userAgent: navigator.userAgent, deviceType });

    const handleUnload = () => {
      const duration = Math.round((Date.now() - startTime.current) / 1000);
      send({ eventType: "time_on_page", sessionId: sid, duration });
    };
    window.addEventListener("beforeunload", handleUnload);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const section = entry.target.id;
            if (section && !sentSections.current.has(section)) {
              sentSections.current.add(section);
              send({ eventType: "section_view", sessionId: sid, section });
            }
          }
        }
      },
      { threshold: 0.25 },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => {
      window.removeEventListener("beforeunload", handleUnload);
      observer.disconnect();
    };
  }, []);

  const trackClick = (element: string) => {
    send({ eventType: "link_click", sessionId: sessionId.current, element });
  };

  return { trackClick };
}
