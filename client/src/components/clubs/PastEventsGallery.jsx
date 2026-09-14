import React, { useEffect, useRef } from 'react';
import { Calendar, MapPin, ArrowRight, Sparkles } from 'lucide-react';

export function PastEventsGallery({ events = [], onSelectEvent, loading = false }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const cards = containerRef.current.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    cards.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [events, loading]);

  if (loading) {
    return (
      <section className="past-events-section">
        <div className="past-events-header">
          <h2 className="past-events-title">
            Past <span className="accent-highlight">Events</span>
          </h2>
          <p className="past-events-subtitle">Relive the moments that brought our community together.</p>
        </div>
        <div className="past-events-masonry">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className={`skeleton ${n === 1 ? 'span-large' : n === 2 ? 'span-portrait' : 'span-medium'}`}
              style={{ minHeight: '220px' }}
            />
          ))}
        </div>
      </section>
    );
  }

  if (!events || events.length === 0) return null;

  // Assign varied editorial masonry span layouts cyclically for visual richness
  const getSpanClass = (index) => {
    const pattern = [
      'span-large',
      'span-portrait',
      'span-medium',
      'span-wide',
      'span-portrait',
      'span-standard',
      'span-standard',
      'span-large',
      'span-portrait',
      'span-medium'
    ];
    return pattern[index % pattern.length];
  };

  return (
    <section className="past-events-section" ref={containerRef} aria-label="Past Campus Events Gallery">
      <div className="past-events-header scroll-reveal">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
          <Sparkles size={18} color="var(--accent-yellow)" />
          <span style={{
            fontSize: '12px',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--accent-lime)'
          }}>
            Memories & Milestones
          </span>
        </div>
        <h2 className="past-events-title">
          Past <span className="accent-highlight">Events</span>
        </h2>
        <p className="past-events-subtitle">
          Relive the moments that brought our community together.
        </p>
      </div>

      <div className="past-events-masonry">
        {events.map((event, index) => {
          const spanClass = getSpanClass(index);
          const organizer = event.club_name || event.organizer_name || 'Campus Society';

          return (
            <div
              key={event.id || index}
              className={`past-event-card ${spanClass} scroll-reveal`}
              style={{ transitionDelay: `${(index % 4) * 0.08}s` }}
              onClick={() => onSelectEvent && onSelectEvent(event)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectEvent && onSelectEvent(event);
                }
              }}
              aria-label={`View details for ${event.title}`}
            >
              <img
                src={event.image || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80'}
                alt={event.title}
                className="past-event-img"
                loading="lazy"
              />

              <div className="past-event-overlay">
                <span className="past-event-tag">
                  {event.category || 'Highlight'}
                </span>

                <h3 className="past-event-title">{event.title}</h3>

                <div className="past-event-meta">
                  <span className="past-event-club">{organizer}</span>
                  <span style={{ opacity: 0.4 }}>•</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={13} color="var(--accent-yellow)" />
                    {event.event_date}
                  </span>
                  {event.location && (
                    <>
                      <span style={{ opacity: 0.4 }}>•</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={13} color="var(--text-muted)" />
                        {event.location}
                      </span>
                    </>
                  )}
                </div>

                <div className="past-event-cta">
                  <span>View Event</span>
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default PastEventsGallery;
