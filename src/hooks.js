import { useEffect, useState, useCallback, useRef } from "react";
import { parseHash } from "./utils.js";

export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash());
  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export function usePersistedState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}

export function usePersistedTheme(key) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(key) || "light";
    } catch {
      return "light";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, theme);
    } catch {}
    document.body.dataset.theme = theme;
  }, [key, theme]);
  return [theme, setTheme];
}

export function useFlashTimer() {
  const flashEndsAtRef = useRef(Date.now() + 6 * 60 * 60 * 1000);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const now = Date.now();
  if (now >= flashEndsAtRef.current) flashEndsAtRef.current = Date.now() + 6 * 60 * 60 * 1000;
  const diff = Math.max(flashEndsAtRef.current - now, 0);
  const hours = String(Math.floor(diff / 3600000)).padStart(2, "0");
  const minutes = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  return { hours, minutes, seconds, tick };
}

export function useToast() {
  const [toast, setToast] = useState({ message: "", visible: false });
  const timerRef = useRef(null);
  const show = useCallback((message) => {
    clearTimeout(timerRef.current);
    setToast({ message, visible: true });
    timerRef.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2600);
  }, []);
  useEffect(() => () => clearTimeout(timerRef.current), []);
  return { toast, showToast: show };
}
