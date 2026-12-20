"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

const specialDays: Record<string, string> = {
  "01-01": "Happy New Year!",
  "02-14": "Happy Valentine's Day!",
  "03-21": "Human Rights Day",
  "04-27": "Happy Freedom Day!",
  "05-01": "Happy Workers' Day!",
  "06-16": "Remembering Youth Day",
  "07-18": "Happy Mandela Day!",
  "08-09": "Happy Women's Day!",
  "09-24": "Happy Heritage Day!",
  "12-16": "Day of Reconciliation",
  "12-24": "Happy Christmas Eve!",
  "12-25": "Merry Christmas!",
  "12-26": "Happy Day of Goodwill!",
  "12-31": "Happy New Year's Eve!",
};

function getGreeting(now: Date) {
  const parts = new Intl.DateTimeFormat("en-ZA", {
    timeZone: "Africa/Johannesburg",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hour = Number(part("hour"));
  const { morning, afternoon, evening } = siteConfig.utilityBar.greetings;
  return {
    time: hour < 12 ? morning : hour < 18 ? afternoon : evening,
    special: specialDays[part("month") + "-" + part("day")] ?? null,
  };
}

export default function Greeting() {
  // Use South African time on every device. Mount first to avoid hydration mismatch.
  const [greeting, setGreeting] = useState<ReturnType<typeof getGreeting> | null>(null);
  useEffect(() => {
    const update = () => setGreeting(getGreeting(new Date()));
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);
  if (!greeting) return <span className="opacity-0">&nbsp;</span>;
  if (!greeting.special) return <span>{greeting.time}</span>;
  return (
    <span className="block py-1 leading-tight">
      <span className="block font-semibold">{greeting.special}</span>
      <span className="block">{greeting.time}</span>
    </span>
  );
}
