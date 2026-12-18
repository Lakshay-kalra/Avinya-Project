import { useEffect, useState } from "react";
import { shuttleStops } from "../../data/mobility";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function ShuttleTracker({ onNavigate }) {
  const [lastChecked, setLastChecked] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setLastChecked(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const refresh = () => {
    setIsRefreshing(true);
    window.setTimeout(() => {
      setLastChecked(new Date());
      setIsRefreshing(false);
    }, 550);
  };

  return (
    <section className="tracker-page content-wrap">
      <div className="page-heading">
        <div>
          <p className="eyebrow">LIVE SHUTTLE TRACKER</p>
          <h1>Rajpura Campus Loop</h1>
          <p>
            A clear view of the next stops between Main Gate and the Hostel
            Block.
          </p>
        </div>
        <button
          className="outline-button"
          onClick={refresh}
          disabled={isRefreshing}
        >
          {isRefreshing ? "Refreshing…" : "Refresh arrivals"} <ArrowIcon />
        </button>
      </div>

      <div className="tracker-layout">
        <section className="tracker-map-card">
          <div className="tracker-map-header">
            <span className="live-pill">
              <i></i> Vehicle 204 on route
            </span>
            <small>
              Checked at{" "}
              {lastChecked.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </small>
          </div>
          <div
            className="tracker-route-map"
            aria-label="Rajpura Campus Loop route illustration"
          >
            <span className="tracker-road tracker-road--one"></span>
            <span className="tracker-road tracker-road--two"></span>
            <svg
              viewBox="0 0 800 330"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M92 238 C 145 248, 150 142, 246 158 S 320 285, 410 264 S 453 86, 575 106 S 675 201, 741 156" />
            </svg>
            {shuttleStops.map((stop) => (
              <span
                className={`tracker-stop ${stop.position} ${stop.status === "arriving" ? "tracker-stop--active" : ""}`}
                key={stop.name}
                title={stop.name}
              ></span>
            ))}
            <span className="tracker-bus">204</span>
            <span className="tracker-map-label tracker-label--north">
              MAIN GATE
            </span>
            <span className="tracker-map-label tracker-label--science">
              CENTRAL LIBRARY
            </span>
            <span className="tracker-map-label tracker-label--athletics">
              HOSTEL BLOCK
            </span>
          </div>
          <div className="tracker-map-footer">
            <span>Route length: 4.2 km</span>
            <span>Full loop: 22 min</span>
          </div>
        </section>

        <aside className="arrival-panel">
          <p className="section-kicker">UPCOMING STOPS</p>
          <h2>Arrival board</h2>
          <div className="tracker-stop-list">
            {shuttleStops.map((stop) => (
              <div key={stop.name}>
                <span
                  className={stop.status === "arriving" ? "is-arriving" : ""}
                ></span>
                <p>
                  <strong>{stop.name}</strong>
                  <small>{stop.detail}</small>
                </p>
                <b className={stop.status === "arriving" ? "is-arriving" : ""}>
                  {stop.minutes}
                </b>
              </div>
            ))}
          </div>
          <button
            className="tracker-service-link"
            onClick={() => onNavigate("Live service")}
          >
            View service updates <ArrowIcon />
          </button>
        </aside>
      </div>
      <p className="prototype-note">
        This tracker refreshes its display locally. Connect it to approved
        university vehicle GPS data before treating ETAs as operational.
      </p>
    </section>
  );
}
