import db from '../config/db.js';

const DEFAULT_SHUTTLES = [
  ['Main Gate', '2 min', 'Next: 8:18 AM', 'stop-one', 'arriving'],
  ['Academic Block', '7 min', 'Next: 8:23 AM', 'stop-two', 'scheduled'],
  ['Central Library', '11 min', 'Next: 8:27 AM', 'stop-three', 'scheduled'],
  ['Hostel Block', '16 min', 'Next: 8:32 AM', 'stop-four', 'scheduled'],
];

const DEFAULT_SERVICES = [
  ['Rajpura Campus Loop', 'On time', 'service-status--good', 'Buses are operating to the published weekday timetable.', 'Updated 1 min ago'],
  ['Patiala Connector', '8–10 min delay', 'service-status--delay', 'Traffic near Rajpura Bus Stand is affecting the morning service.', 'Updated 4 min ago'],
  ['Chandigarh Connector', 'Minor change', 'service-status--change', 'The Main Gate pickup point is temporarily moved to Gate 2.', 'Updated 12 min ago'],
];

const DEFAULT_RIDES = [
  ['prianshika-rajpura-campus', 'PM', 'Prianshika Makker', 'Computer Science · Year 3', 'Rajpura Bus Stand → Chitkara University', 'Rajpura Bus Stand', 'Chitkara University', 'Today · 8:10 AM', '2 seats left', 2, '#d8c3ef', 'Verified driver'],
  ['yashasvi-patiala-campus', 'YG', 'Yashasvi Gupta', 'Engineering · Year 2', 'Patiala → Chitkara University', 'Patiala', 'Chitkara University', 'Today · 8:25 AM', '1 seat left', 1, '#b8d9d2', 'Verified driver'],
  ['umesh-ambala-campus', 'UM', 'Umesh Mittal', 'Business Administration · Year 4', 'Ambala Cantt → Chitkara University', 'Ambala Cantt', 'Chitkara University', 'Tomorrow · 9:00 AM', '3 seats left', 3, '#f3d3a1', 'Verified driver'],
  ['harleen-campus-chandigarh', 'HK', 'Harleen Kaur', 'Architecture · Year 1', 'Chitkara University → Chandigarh ISBT', 'Chitkara University', 'Chandigarh ISBT', 'Today · 4:45 PM', '2 seats left', 2, '#c1d8f1', 'Verified driver'],
];

const DEFAULT_SCHEDULE = [
  ['data-structures', '10:00 AM', '90 min', 'Data structures', 'Academic Block · Room 201', 'Class', 'schedule-color--green'],
  ['design-studio', '1:30 PM', '120 min', 'Design research studio', 'Academic Block · Studio 4', 'Class', 'schedule-color--orange'],
  ['evening-carpool', '4:45 PM', '35 min', 'Ride with Harleen Kaur', 'Main Gate → Chandigarh ISBT', 'Carpool', 'schedule-color--purple'],
];

function ensureCommuteSeeded() {
  const count = db.prepare('SELECT COUNT(*) as count FROM commute_rides').get()?.count || 0;
  if (count > 0) return;

  const insShuttle = db.prepare('INSERT INTO commute_shuttles (name, minutes, detail, position, status) VALUES (?, ?, ?, ?, ?)');
  DEFAULT_SHUTTLES.forEach((row) => insShuttle.run(...row));

  const insService = db.prepare('INSERT INTO commute_services (route, status, status_class, description, updated_label) VALUES (?, ?, ?, ?, ?)');
  DEFAULT_SERVICES.forEach((row) => insService.run(...row));

  const insRide = db.prepare('INSERT OR IGNORE INTO commute_rides (slug, initials, name, role, route, origin, destination, time_label, seats_label, seat_count, color, badge) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
  DEFAULT_RIDES.forEach((row) => insRide.run(...row));

  const insSchedule = db.prepare('INSERT OR IGNORE INTO commute_schedule (slug, time_label, duration, title, location, kind, color) VALUES (?, ?, ?, ?, ?, ?, ?)');
  DEFAULT_SCHEDULE.forEach((row) => insSchedule.run(...row));
}

const mapRide = (r) => ({
  id: r.slug,
  initials: r.initials,
  name: r.name,
  role: r.role,
  route: r.route,
  origin: r.origin,
  destination: r.destination,
  time: r.time_label,
  seats: r.seats_label,
  seatCount: r.seat_count,
  color: r.color,
  badge: r.badge,
});

export function getOverview(req, res) {
  ensureCommuteSeeded();
  const shuttles = db.prepare('SELECT id, name, minutes, detail, position, status FROM commute_shuttles ORDER BY id').all();
  const services = db.prepare('SELECT id, route, status, status_class as statusClass, description, updated_label as updated FROM commute_services ORDER BY id').all();
  const rides = db.prepare('SELECT * FROM commute_rides ORDER BY id DESC').all().map(mapRide);
  const schedule = db.prepare('SELECT slug as id, time_label as time, duration, title, location, kind, color FROM commute_schedule ORDER BY id').all();
  res.json({ success: true, data: { shuttles, services, rides, schedule } });
}

export function getRides(req, res) {
  ensureCommuteSeeded();
  const rides = db.prepare('SELECT * FROM commute_rides ORDER BY id DESC').all().map(mapRide);
  res.json({ success: true, data: rides });
}

export function createRide(req, res) {
  ensureCommuteSeeded();
  const { name = 'Campus Student', role = 'Student', origin, destination, time = 'Today · 5:00 PM', seatCount = 2 } = req.body;
  if (!origin || !destination) {
    return res.status(400).json({ success: false, message: 'Origin and destination are required.' });
  }
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase() || 'CS';
  const slug = `${initials.toLowerCase()}-${Date.now()}`;
  const count = Math.max(1, Number(seatCount) || 1);
  const seatsLabel = `${count} ${count === 1 ? 'seat' : 'seats'} left`;
  const route = `${origin} → ${destination}`;

  db.prepare('INSERT INTO commute_rides (slug, initials, name, role, route, origin, destination, time_label, seats_label, seat_count, color, badge) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(slug, initials, name, role, route, origin, destination, time, seatsLabel, count, '#b8d9d2', 'Verified driver');

  const created = db.prepare('SELECT * FROM commute_rides WHERE slug = ?').get(slug);
  res.status(201).json({ success: true, data: mapRide(created) });
}

export function requestRide(req, res) {
  ensureCommuteSeeded();
  const { slug } = req.params;
  const ride = db.prepare('SELECT * FROM commute_rides WHERE slug = ?').get(slug);
  if (!ride) return res.status(404).json({ success: false, message: 'Ride not found.' });

  const nextCount = Math.max(0, ride.seat_count - 1);
  const nextLabel = nextCount > 0 ? `${nextCount} ${nextCount === 1 ? 'seat' : 'seats'} left` : 'Full';
  db.prepare('UPDATE commute_rides SET seat_count = ?, seats_label = ? WHERE slug = ?').run(nextCount, nextLabel, slug);

  const updated = db.prepare('SELECT * FROM commute_rides WHERE slug = ?').get(slug);
  res.json({ success: true, data: mapRide(updated) });
}

export function getSchedule(req, res) {
  ensureCommuteSeeded();
  const schedule = db.prepare('SELECT slug as id, time_label as time, duration, title, location, kind, color FROM commute_schedule ORDER BY id').all();
  res.json({ success: true, data: schedule });
}

export function addScheduleItem(req, res) {
  ensureCommuteSeeded();
  const { slug = `trip-${Date.now()}`, time = '9:10 AM', duration = '18 min', title, location, kind = 'Shuttle', color = 'schedule-color--blue' } = req.body;
  if (!title || !location) return res.status(400).json({ success: false, message: 'Title and location are required.' });

  db.prepare('INSERT OR IGNORE INTO commute_schedule (slug, time_label, duration, title, location, kind, color) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run(slug, time, duration, title, location, kind, color);
  const item = db.prepare('SELECT slug as id, time_label as time, duration, title, location, kind, color FROM commute_schedule WHERE slug = ?').get(slug);
  res.status(201).json({ success: true, data: item });
}
