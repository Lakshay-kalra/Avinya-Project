import React, { useEffect, useRef, useState, lazy, Suspense } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Bus, Car, Clock, Info, Leaf, MapPin, Plus, Route, Calendar, Check, ArrowRight, X, Users } from "lucide-react";
import "../styles/commute.css";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";
import LiveConditions from "../components/commute/LiveConditions";
import TimeGreeting from "../components/commute/TimeGreeting";

gsap.registerPlugin(useGSAP);

const CampusMap = lazy(() => import("./commute/CampusMap"));
const LiveService = lazy(() => import("./commute/LiveService"));
const ShuttleTracker = lazy(() => import("./commute/ShuttleTracker"));
const RideBoard = lazy(() => import("./commute/RideBoard"));
const PlanTrip = lazy(() => import("./commute/PlanTrip"));
const MySchedule = lazy(() => import("./commute/MySchedule"));

const TABS = [
  { id: "Overview", label: "Overview", icon: Bus },
  { id: "Campus Map", label: "Campus Map", icon: MapPin },
  { id: "Live service", label: "Live Service", icon: Info },
  { id: "Shuttle tracker", label: "Shuttle Tracker", icon: Bus },
  { id: "Ride board", label: "Ride Board", icon: Car },
  { id: "Plan a trip", label: "Plan a Trip", icon: Route },
  { id: "My schedule", label: "My Schedule", icon: Calendar },
];

function CommuteSkeleton() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: "20px", paddingTop: "12px" }} aria-busy="true">
      <div style={{ height: "220px", borderRadius: "12px", background: "var(--surface)" }} />
      <div style={{ height: "220px", borderRadius: "12px", background: "var(--surface)" }} />
    </div>
  );
}

export default function CommutePage({ initialTab = "Overview" }) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [noticeVisible, setNoticeVisible] = useState(true);
  const [loading, setLoading] = useState(true);
  const [shuttles, setShuttles] = useState([]);
  const [services, setServices] = useState([]);
  const [rides, setRides] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [joinedRides, setJoinedRides] = useState([]);
  const [selectedRide, setSelectedRide] = useState(null);
  const panelRef = useRef(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getCommuteOverview()
      .then((res) => {
        if (!active || !res?.success || !res.data) return;
        setShuttles(res.data.shuttles || []);
        setServices(res.data.services || []);
        setRides(res.data.rides || []);
        setSchedule(res.data.schedule || []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useGSAP(
    () => {
      if (!panelRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          panelRef.current,
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out", clearProps: "transform" }
        );
      });
      return () => mm.revert();
    },
    { dependencies: [activeTab, loading], scope: panelRef }
  );

  const navigate = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleJoinRide = async (ride) => {
    try {
      const res = await api.requestCommuteRide(ride.id);
      if (res?.success && res.data) {
        setRides((prev) => prev.map((r) => (r.id === ride.id ? res.data : r)));
      }
    } catch {
      // Keep local request state if offline
    }
    setJoinedRides((prev) => [...prev, ride.id || ride.name]);
    setSelectedRide(null);
  };

  const displayName = user?.name || user?.full_name || user?.email?.split("@")[0] || "Student";
  const activeAlert = services.find((s) => s.status !== "On time");
  const nextSchedule = schedule[0];

  return (
    <section className="commute-scope" style={{ width: "100%", maxWidth: "1180px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          paddingBottom: "18px",
          marginBottom: "20px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {TABS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => navigate(id)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: active ? "1px solid var(--primary)" : "1px solid var(--border)",
                  background: active ? "var(--primary)" : "var(--card)",
                  color: active ? "#fff" : "var(--text-primary)",
                  fontSize: "13px",
                  fontWeight: active ? 600 : 500,
                }}
              >
                <Icon size={15} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
        <LiveConditions />
      </div>

      <div ref={panelRef}>
        <Suspense fallback={<CommuteSkeleton />}>
          {activeTab === "Campus Map" && <CampusMap onNavigate={navigate} />}
          {activeTab === "Live service" && <LiveService onNavigate={navigate} />}
          {activeTab === "Shuttle tracker" && <ShuttleTracker onNavigate={navigate} />}
          {activeTab === "Ride board" && <RideBoard onNavigate={navigate} />}
          {activeTab === "Plan a trip" && <PlanTrip onNavigate={navigate} />}
          {activeTab === "My schedule" && <MySchedule onNavigate={navigate} />}
        </Suspense>

        {activeTab === "Overview" && (
          <div className="content-wrap" style={{ padding: 0 }}>
            <div className="intro-row">
              <div>
                <TimeGreeting name={displayName} />
                <p className="intro-copy">
                  {shuttles.length
                    ? `${shuttles.length} active shuttle stops · ${rides.length} verified rides available`
                    : "Connecting to campus mobility feed..."}
                </p>
              </div>
              <button className="outline-button" onClick={() => navigate("Plan a trip")}>
                <Route size={17} /> Plan a trip
              </button>
            </div>

            {noticeVisible && activeAlert && (
              <section className="service-notice" aria-label="Service advisory">
                <div className="notice-icon">
                  <Info size={18} />
                </div>
                <div>
                  <strong>
                    {activeAlert.route}: {activeAlert.status}
                  </strong>
                  <span>{activeAlert.description}</span>
                </div>
                <button className="notice-details" onClick={() => navigate("Live service")}>
                  View details <ArrowRight size={15} />
                </button>
                <button
                  className="notice-close"
                  onClick={() => setNoticeVisible(false)}
                  aria-label="Dismiss service advisory"
                >
                  <X size={17} />
                </button>
              </section>
            )}

            {loading ? (
              <CommuteSkeleton />
            ) : (
              <>
                <section className="dashboard-grid">
                  <article className="shuttle-card">
                    <div className="card-heading">
                      <h2>Rajpura Campus Loop</h2>
                      <span className="live-pill">
                        <i /> On route
                      </span>
                    </div>

                    <div className="stop-list" style={{ marginTop: "12px" }}>
                      {shuttles.map((stop) => (
                        <div className="stop-row" key={stop.name}>
                          <span className={`stop-bullet ${stop.status === "arriving" ? "stop-bullet--active" : ""}`} />
                          <span className="stop-name">
                            <strong>{stop.name}</strong>
                            <small>{stop.detail}</small>
                          </span>
                          <strong className={stop.status === "arriving" ? "arrival-time" : ""}>{stop.minutes}</strong>
                        </div>
                      ))}
                    </div>
                    <button className="text-button" onClick={() => navigate("Shuttle tracker")}>
                      Open live tracker <ArrowRight size={16} />
                    </button>
                  </article>

                  <div className="right-column">
                    <article className="trip-card">
                      <div className="trip-copy">
                        <h2>{nextSchedule ? nextSchedule.title : "Next Campus Trip"}</h2>
                        <span>
                          <Clock size={15} /> {nextSchedule ? `${nextSchedule.time} · ${nextSchedule.duration}` : "Check schedule"}
                        </span>
                      </div>
                      <div className="trip-route">
                        <div>
                          <i />
                          <span>
                            <small>LOCATION</small>
                            {nextSchedule ? nextSchedule.location : "Main Gate"}
                          </span>
                        </div>
                      </div>
                      <button className="dark-button" onClick={() => navigate("My schedule")}>
                        Open schedule <ArrowRight size={16} />
                      </button>
                    </article>

                    <article className="impact-card">
                      <div className="impact-icon">
                        <Leaf size={20} />
                      </div>
                      <div>
                        <h2>{rides.length * 11} kg CO₂ saved</h2>
                        <p>Calculated from {rides.length} active carpool routes and {shuttles.length} shuttle stops.</p>
                      </div>
                    </article>
                  </div>
                </section>

                <section className="ride-section">
                  <div className="section-title-row">
                    <h2>Community Rides</h2>
                    <button className="text-button" onClick={() => navigate("Ride board")}>
                      Browse ride board <ArrowRight size={16} />
                    </button>
                  </div>
                  <div className="ride-grid">
                    {rides.slice(0, 2).map((ride) => {
                      const joined = joinedRides.includes(ride.id || ride.name);
                      return (
                        <article className="ride-card" key={ride.id || ride.name}>
                          <div className="ride-card-top">
                            <div className="ride-person">
                              <div className="avatar" style={{ background: ride.color }}>
                                {ride.initials}
                              </div>
                              <span>
                                <strong>{ride.name}</strong>
                                <small>{ride.role}</small>
                              </span>
                            </div>
                            <span className="verified">
                              <Check size={12} /> {ride.badge}
                            </span>
                          </div>
                          <div className="ride-route">
                            <span>
                              <MapPin size={16} />
                            </span>
                            <div>
                              <strong>{ride.route}</strong>
                              <small>
                                <Clock size={13} /> {ride.time}
                              </small>
                            </div>
                          </div>
                          <div className="ride-card-bottom">
                            <span>
                              <Users size={16} /> {joined ? "Seat requested" : ride.seats}
                            </span>
                            <button
                              className={joined ? "joined-button" : "request-button"}
                              disabled={joined}
                              onClick={() => setSelectedRide(ride)}
                            >
                              {joined ? (
                                <>
                                  <Check size={15} /> Requested
                                </>
                              ) : (
                                <>
                                  Request seat <ArrowRight size={15} />
                                </>
                              )}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                    <button className="offer-card" onClick={() => navigate("Plan a trip")}>
                      <span className="offer-plus">
                        <Plus size={22} />
                      </span>
                      <strong>Heading this way?</strong>
                      <small>Offer a ride to fellow students.</small>
                      <span className="offer-link">
                        Post a ride <ArrowRight size={15} />
                      </span>
                    </button>
                  </div>
                </section>
              </>
            )}
          </div>
        )}
      </div>

      {selectedRide && (
        <div className="modal-backdrop" role="presentation">
          <section className="modal" role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setSelectedRide(null)} aria-label="Close dialog">
              <X size={18} />
            </button>
            <div className="modal-symbol">
              <Car size={22} />
            </div>
            <h2>Request a seat with {selectedRide.name}?</h2>
            <p>
              {selectedRide.route} · {selectedRide.time}. Your university profile will be shared only after they accept.
            </p>
            <div className="modal-actions">
              <button className="outline-button" onClick={() => setSelectedRide(null)}>
                Cancel
              </button>
              <button className="dark-button" onClick={() => handleJoinRide(selectedRide)}>
                Send request <ArrowRight size={16} />
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}
