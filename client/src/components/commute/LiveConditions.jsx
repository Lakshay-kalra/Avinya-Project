import { useEffect, useMemo, useState } from "react";

const weatherDescriptions = {
  0: "Clear",
  1: "Mostly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Foggy",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Heavy drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Rain showers",
  82: "Heavy showers",
  95: "Thunderstorm",
};

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export default function LiveConditions() {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("idle");
  const [timezone, setTimezone] = useState();

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const currentTime = useMemo(
    () =>
      new Intl.DateTimeFormat([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: timezone,
      }).format(now),
    [now, timezone],
  );

  const requestConditions = () => {
    if (!navigator.geolocation) {
      setStatus("unsupported");
      return;
    }

    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,weather_code&timezone=auto`,
          );
          if (!response.ok) throw new Error("Weather service unavailable");

          const data = await response.json();
          setWeather({
            temperature: Math.round(data.current.temperature_2m),
            description:
              weatherDescriptions[data.current.weather_code] ??
              "Current weather",
            unit: data.current_units.temperature_2m,
          });
          setTimezone(data.timezone);
          setStatus("ready");
        } catch {
          setStatus("error");
        }
      },
      () => setStatus("denied"),
      { enableHighAccuracy: false, maximumAge: 15 * 60 * 1000, timeout: 10000 },
    );
  };

  const weatherLabel =
    status === "locating"
      ? "Finding weather…"
      : weather
        ? `${weather.temperature}${weather.unit} · ${weather.description}`
        : status === "denied"
          ? "Location blocked"
          : status === "error"
            ? "Weather unavailable"
            : status === "unsupported"
              ? "Location unavailable"
              : "Enable local weather";

  return (
    <div className="live-conditions">
      <div className="live-clock" aria-live="polite">
        <span>LOCAL TIME</span>
        <strong>{currentTime}</strong>
      </div>
      <button
        className="weather"
        onClick={requestConditions}
        disabled={status === "locating"}
        aria-label="Use my location to show live weather"
      >
        <PinIcon />
        <span className="weather-copy">{weatherLabel}</span>
      </button>
    </div>
  );
}
