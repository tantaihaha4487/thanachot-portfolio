"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const refresh = () => onChange();
  const interval = window.setInterval(refresh, 60_000);
  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(interval);
    window.removeEventListener("focus", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

function currentYear() {
  return new Date().getFullYear();
}

export default function Copyright({ initialYear }: { initialYear: number }) {
  const year = useSyncExternalStore(subscribe, currentYear, () => initialYear);

  return <p>Copyright {year} Thanachot Phomthong</p>;
}
