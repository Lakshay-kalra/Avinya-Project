import { useEffect, useMemo, useState } from "react";

function greetingFor(hour) {
  if (hour < 5) return "Good night";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function TimeGreeting({ name }) {
  const [now, setNow] = useState(() => new Date());
  const firstName = name.trim().split(/\s+/)[0] || "there";

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const dateLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
        .format(now)
        .toUpperCase(),
    [now],
  );

  return (
    <>
      <p className="eyebrow">{dateLabel}</p>
      <h1>
        {greetingFor(now.getHours())}, {firstName}.
      </h1>
    </>
  );
}
