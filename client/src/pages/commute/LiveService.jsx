import { useEffect, useState } from "react";
import { liveServices } from "../../data/mobility";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function LiveService({ onNavigate }) {
  const [checkedAt, setCheckedAt] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setCheckedAt(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const refresh = () => {
    setIsRefreshing(true);
    window.setTimeout(() => {
      setCheckedAt(new Date());
      setIsRefreshing(false);
    }, 650);
  };

  return (
    <section className="live-service-page content-wrap">
      <div className="page-heading">
        <div>
          <p className="eyebrow">CAMPUS TRANSPORT STATUS</p>
          <h1>Live service</h1>
          <p>
            Current service notices and route status for Chitkara University,
            Rajpura.
          </p>
        </div>
        <button
          className="outline-button"
          onClick={refresh}
          disabled={isRefreshing}
        >
          {isRefreshing ? "Checking…" : "Check for updates"} <ArrowIcon />
        </button>
      </div>

      <section className="service-overview-banner">
        <div>
          <span className="live-pill">
            <i></i> Service operating
          </span>
          <h2>Most routes are running normally.</h2>
          <p>
            One delay and one temporary stop change need attention before you
            travel.
          </p>
        </div>
        <small>
          Last checked{" "}
          {checkedAt.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </small>
      </section>

      <div className="service-list">
        {liveServices.map((service) => (
          <article key={service.route}>
            <span className={service.statusClass}></span>
            <div>
              <p>{service.route}</p>
              <h2>{service.status}</h2>
              <small>{service.description}</small>
            </div>
            <time>{service.updated}</time>
            <button onClick={() => onNavigate("Shuttle tracker")}>
              Track route <ArrowIcon />
            </button>
          </article>
        ))}
      </div>
      <section className="service-information-card">
        <div>
          <p className="section-kicker">GET THE RIGHT ALERTS</p>
          <h2>Notifications are your safety net.</h2>
          <p>
            Turn on service alerts to receive meaningful changes to routes you
            use, rather than checking this page constantly.
          </p>
        </div>
        <button className="dark-button" onClick={() => onNavigate("Settings")}>
          Manage alerts <ArrowIcon />
        </button>
      </section>
      <p className="prototype-note">
        The timestamps and refresh feedback work in the browser; live route
        statuses still need an approved university operations feed.
      </p>
    </section>
  );
}
