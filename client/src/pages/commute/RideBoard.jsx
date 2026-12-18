import { useMemo, useState } from "react";
import { rides } from "../../data/mobility";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function RideBoard({ onNavigate }) {
  const [destination, setDestination] = useState("All destinations");
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(true);
  const [requested, setRequested] = useState([]);

  const visibleRides = useMemo(
    () =>
      rides.filter(
        (ride) =>
          (destination === "All destinations" ||
            ride.destination === destination) &&
          (!showOnlyAvailable || ride.seatCount > 0),
      ),
    [destination, showOnlyAvailable],
  );

  return (
    <section className="ride-board-page content-wrap">
      <div className="page-heading">
        <div>
          <p className="eyebrow">VERIFIED STUDENT RIDES</p>
          <h1>Ride board</h1>
          <p>
            Find a campus commute, or post one when you have room in your car.
          </p>
        </div>
        <button
          className="compact-post-button"
          onClick={() => onNavigate("Plan a trip")}
        >
          Post a ride <ArrowIcon />
        </button>
      </div>

      <div className="ride-board-toolbar">
        <label>
          Going to
          <select
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
          >
            <option>All destinations</option>
            <option>Chitkara University</option>
            <option>Chandigarh ISBT</option>
          </select>
        </label>
        <label className="compact-checkbox">
          <input
            type="checkbox"
            checked={showOnlyAvailable}
            onChange={(event) => setShowOnlyAvailable(event.target.checked)}
          />
          <span>Available seats only</span>
        </label>
        <span>{visibleRides.length} matching rides</span>
      </div>

      <div className="full-ride-grid">
        {visibleRides.map((ride) => {
          const hasRequested = requested.includes(ride.id);
          return (
            <article className="ride-board-card" key={ride.id}>
              <div className="ride-board-person">
                <div className="avatar" style={{ background: ride.color }}>
                  {ride.initials}
                </div>
                <div>
                  <strong>{ride.name}</strong>
                  <small>{ride.role}</small>
                </div>
                <em>{ride.badge}</em>
              </div>
              <div className="board-journey">
                <span>{ride.origin}</span>
                <i></i>
                <span>{ride.destination}</span>
              </div>
              <div className="ride-board-meta">
                <span>{ride.time}</span>
                <span>{hasRequested ? "Request sent" : ride.seats}</span>
              </div>
              <button
                className={
                  hasRequested
                    ? "ride-board-request ride-board-request--requested"
                    : "ride-board-request"
                }
                disabled={hasRequested}
                onClick={() => setRequested((current) => [...current, ride.id])}
              >
                {hasRequested ? "Requested" : "Request seat"} <ArrowIcon />
              </button>
            </article>
          );
        })}
      </div>
      {!visibleRides.length && (
        <div className="empty-help-state">
          <strong>No rides match these filters.</strong>
          <span>Try another destination or post a ride for your route.</span>
        </div>
      )}
      <p className="safety-note">
        Requests are limited to verified students. Do not share a home address,
        phone number, or payment details before the ride is accepted.
      </p>
    </section>
  );
}
