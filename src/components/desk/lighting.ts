import { useEffect, useState } from "react";

export type TimeOfDay = "morning" | "afternoon" | "evening" | "night";

export function getTimeOfDay(d = new Date()): TimeOfDay {
  const h = d.getHours();
  if (h >= 5 && h < 11) return "morning";
  if (h >= 11 && h < 17) return "afternoon";
  if (h >= 17 && h < 21) return "evening";
  return "night";
}

const LABELS: Record<TimeOfDay, string> = {
  morning: "Morning light",
  afternoon: "Afternoon",
  evening: "Golden hour",
  night: "Lamp light",
};

export function useTimeOfDay(): [TimeOfDay, (t: TimeOfDay) => void, string] {
  const [tod, setTod] = useState<TimeOfDay>("evening");
  useEffect(() => {
    setTod(getTimeOfDay());
  }, []);
  return [tod, setTod, LABELS[tod]];
}

export function ambienceFor(tod: TimeOfDay) {
  switch (tod) {
    case "morning":
      return {
        bg: "bg-[oklch(0.22_0.01_240)]",
        wash: "bg-gradient-to-tr from-slate-900/30 via-transparent to-sky-200/10",
        glow: "bg-sky-200/10",
      };
    case "afternoon":
      return {
        bg: "bg-[oklch(0.20_0.01_250)]",
        wash: "bg-gradient-to-tr from-slate-950 via-transparent to-stone-200/5",
        glow: "bg-stone-100/5",
      };
    case "evening":
      return {
        bg: "bg-neutral-950",
        wash: "bg-gradient-to-tr from-black via-transparent to-amber-900/10",
        glow: "bg-amber-200/10",
      };
    case "night":
      return {
        bg: "bg-[oklch(0.10_0.005_270)]",
        wash: "bg-gradient-to-tr from-black via-transparent to-amber-900/15",
        glow: "bg-amber-300/15",
      };
  }
}
