import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const SESSION_KEY = "mudenga_visit_session";

const getSessionId = () => {
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
};

/**
 * Fire-and-forget visit logging. Skips admin pages and dedupes per (path, session).
 */
export const useVisitTracker = () => {
  const { pathname } = useLocation();
  const logged = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    if (logged.current.has(pathname)) return;
    logged.current.add(pathname);

    const session_id = getSessionId();
    fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        path: pathname,
        referrer: document.referrer || null,
        user_agent: navigator.userAgent.slice(0, 500),
        session_id,
      }),
    }).catch(() => {
      // ignore
    });
  }, [pathname]);
};
