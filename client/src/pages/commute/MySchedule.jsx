import { useMemo, useState } from "react";
import { scheduleItems } from "../../data/mobility";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function MySchedule({ onNavigate }) {
  const [items, setItems] = useState(scheduleItems);
  const [filter, setFilter] = useState("All");
  const [tripSaved, setTripSaved] = useState(false);

  const filteredItems = useMemo(
    () => items.filter((item) => filter === "All" || item.kind === filter),
    [filter, items],
  );

  const addTrip = () => {
    if (items.some((item) => item.id === "rajpura-bus-stand-trip")) return;
    setItems((current) => [
      ...current,
      {
        id: "rajpura-bus-stand-trip",
        time: "9:10 AM",
        duration: "18 min",
        title: "Rajpura Campus Loop to Main Gate",
        location: "Rajpura Bus Stand · Vehicle 204",
        kind: "Shuttle",
        color: "schedule-color--blue",
      },
    ]);
    setTripSaved(true);
  };

  return (
    <section className="schedule-page content-wrap">
      <div className="page-heading">
        <div>
          <p className="eyebrow">FRIDAY, SEPTEMBER 12</p>
          <h1>My schedule</h1>
          <p>Classes, planned trips, and ride-board matches for today.</p>
        </div>
        <button className="dark-button" onClick={addTrip}>
          {tripSaved ? "Trip added" : "Add a trip"} <ArrowIcon />
        </button>
      </div>

      <div className="schedule-summary-grid">
        <article>
          <span>NEXT UP</span>
          <strong>Rajpura Campus Loop to Main Gate</strong>
          <small>Leave Rajpura Bus Stand at 9:10 AM</small>
        </article>
        <article>
          <span>ON CAMPUS</span>
          <strong>2 classes today</strong>
          <small>Last class ends at 3:30 PM</small>
        </article>
        <article>
          <span>RIDE BOARD</span>
          <strong>1 active match</strong>
          <small>Rajpura Bus Stand at 4:45 PM</small>
        </article>
      </div>

      <section className="schedule-timeline-card">
        <div className="schedule-toolbar">
          <div>
            <p className="section-kicker">TODAY’S ITINERARY</p>
            <h2>Friday at a glance</h2>
          </div>
          <div className="schedule-filters">
            {["All", "Class", "Shuttle", "Carpool"].map((option) => (
              <button
                className={filter === option ? "is-selected" : ""}
                key={option}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="schedule-timeline">
          {filteredItems.map((item) => (
            <article key={item.id}>
              <time>
                <strong>{item.time}</strong>
                <span>{item.duration}</span>
              </time>
              <i className={item.color}></i>
              <div>
                <span>{item.kind}</span>
                <h3>{item.title}</h3>
                <p>{item.location}</p>
              </div>
              <button aria-label={`Open ${item.title}`}>
                Open <ArrowIcon />
              </button>
            </article>
          ))}
          {!filteredItems.length && (
            <div className="empty-help-state">
              <strong>No {filter.toLowerCase()} plans for today.</strong>
              <span>Use Plan a trip to add one to your itinerary.</span>
            </div>
          )}
        </div>
      </section>
      <button
        className="schedule-plan-link"
        onClick={() => onNavigate("Plan a trip")}
      >
        Plan another trip <ArrowIcon />
      </button>
    </section>
  );
}
