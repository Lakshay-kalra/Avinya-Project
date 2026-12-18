import { useMemo, useState } from "react";

const locations = [
  "Main Gate",
  "Academic Block",
  "Central Library",
  "Hostel Block",
  "Rajpura Bus Stand",
  "Chitkara University",
];

const travelModes = [
  {
    id: "shuttle",
    label: "Rajpura Campus Loop",
    time: "18 min",
    detail: "Walk 3 min · Rajpura Campus Loop · Walk 2 min",
    departure: "9:10 AM",
    arrival: "9:28 AM",
    tone: "route-option--shuttle",
    note: "Recommended based on current arrivals",
  },
  {
    id: "walk",
    label: "Walk",
    time: "29 min",
    detail: "Direct campus route via the academic block",
    departure: "9:10 AM",
    arrival: "9:39 AM",
    tone: "route-option--walk",
    note: "No waiting time",
  },
  {
    id: "carpool",
    label: "Ride board match",
    time: "14 min",
    detail: "Prianshika Makker has two seats from Rajpura Bus Stand",
    departure: "9:12 AM",
    arrival: "9:26 AM",
    tone: "route-option--carpool",
    note: "Request required",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function SwapIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7h11M15 3l4 4-4 4M17 17H6M9 13l-4 4 4 4" />
    </svg>
  );
}

export default function PlanTrip({ onNavigate }) {
  const [start, setStart] = useState("Main Gate");
  const [destination, setDestination] = useState("Rajpura Bus Stand");
  const [routeVisible, setRouteVisible] = useState(true);
  const [selectedRoute, setSelectedRoute] = useState("shuttle");

  const selected = useMemo(
    () => travelModes.find((option) => option.id === selectedRoute),
    [selectedRoute],
  );

  const swapStops = () => {
    setStart(destination);
    setDestination(start);
    setRouteVisible(false);
  };

  return (
    <section className="trip-planner-page content-wrap">
      <div className="page-heading">
        <div>
          <p className="eyebrow">CAMPUS TRIP PLANNER</p>
          <h1>Plan a trip</h1>
          <p>
            Compare shuttle, walking, and verified ride-board options before you
            leave.
          </p>
        </div>
        <button
          className="outline-button"
          onClick={() => onNavigate("My schedule")}
        >
          View my schedule <ArrowIcon />
        </button>
      </div>

      <section className="trip-planner-card">
        <div className="planner-form">
          <label>
            <span>Leaving from</span>
            <select
              value={start}
              onChange={(event) => setStart(event.target.value)}
            >
              {locations.map((location) => (
                <option key={location}>{location}</option>
              ))}
            </select>
          </label>
          <button
            className="swap-button"
            onClick={swapStops}
            aria-label="Swap start and destination"
          >
            <SwapIcon />
          </button>
          <label>
            <span>Going to</span>
            <select
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
            >
              {locations.map((location) => (
                <option key={location}>{location}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Leaving</span>
            <select defaultValue="Now">
              <option>Now</option>
              <option>In 15 minutes</option>
              <option>At 9:10 AM</option>
              <option>At 10:00 AM</option>
            </select>
          </label>
          <button className="dark-button" onClick={() => setRouteVisible(true)}>
            Find routes <ArrowIcon />
          </button>
        </div>
      </section>

      {routeVisible && (
        <section className="trip-results" aria-live="polite">
          <div className="trip-results-heading">
            <div>
              <p className="section-kicker">BEST OPTIONS FOR NOW</p>
              <h2>
                {start} <span>to</span> {destination}
              </h2>
            </div>
            <span>Results update when you search again</span>
          </div>
          <div className="route-option-list">
            {travelModes.map((route) => (
              <button
                className={`route-option ${route.tone} ${selectedRoute === route.id ? "route-option--selected" : ""}`}
                key={route.id}
                onClick={() => setSelectedRoute(route.id)}
              >
                <span className="route-option-dot"></span>
                <div>
                  <strong>{route.label}</strong>
                  <small>{route.detail}</small>
                </div>
                <div className="route-times">
                  <b>{route.time}</b>
                  <span>
                    {route.departure} → {route.arrival}
                  </span>
                </div>
                <em>{route.note}</em>
              </button>
            ))}
          </div>
          <div className="selected-route-summary">
            <div>
              <span>SELECTED ROUTE</span>
              <strong>{selected.label}</strong>
            </div>
            <div>
              <span>LEAVE</span>
              <strong>{selected.departure}</strong>
            </div>
            <div>
              <span>ARRIVE</span>
              <strong>{selected.arrival}</strong>
            </div>
            <button onClick={() => onNavigate("My schedule")}>
              Save to schedule <ArrowIcon />
            </button>
          </div>
        </section>
      )}
      <p className="prototype-note">
        Route comparisons are illustrative. A production trip planner needs live
        road, shuttle, walking-network, and carpool availability data.
      </p>
    </section>
  );
}
