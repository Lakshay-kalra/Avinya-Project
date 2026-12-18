// src/data/mapData.js

// 1. Buildings metadata & hall mappings
export const BUILDINGS = [
  {
    id: "lee-corbusier",
    name: "Lee Corbusier Block",
    type: "academic",
    description: "Main academic building housing engineering and design departments.",
    photoUrl: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80",
    polygon: [
      [580, 240],
      [640, 280],
      [600, 320],
      [540, 280],
    ],
    hallsInside: ["Pierre Hall", "Le Corbusier Auditorium", "Design Studio 1"],
  },
  {
    id: "edison",
    name: "Edison Block",
    type: "academic",
    description: "Electrical and Electronics block with specialized research labs.",
    photoUrl: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=600&q=80",
    polygon: [
      [450, 260],
      [510, 310],
      [470, 350],
      [410, 300],
    ],
    hallsInside: ["Faraday Hall", "Tesla Seminar Room", "MOOC Hall"],
  },
  {
    id: "aristotle-hostel",
    name: "Aristotle Hostel",
    type: "hostel",
    description: "Boys residence hall equipped with gym and indoor recreation.",
    photoUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=600&q=80",
    polygon: [
      [420, 600],
      [490, 650],
      [440, 700],
      [370, 650],
    ],
    hallsInside: [],
  },
  {
    id: "square-one",
    name: "Square One Food Court",
    type: "food",
    description: "Central food hub featuring Haveli, SubWay, and local eateries.",
    photoUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
    polygon: [
      [300, 350],
      [360, 400],
      [320, 430],
      [260, 380],
    ],
    hallsInside: ["Haveli outlet", "Nescafe Kiosk"],
  },
  {
    id: "martin-luther",
    name: "Martin Luther Block",
    type: "academic",
    description: "Academic and conference block with modern seminar facilities.",
    photoUrl: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=600&q=80",
    polygon: [
      [310, 430],
      [380, 480],
      [330, 520],
      [260, 470],
    ],
    hallsInside: ["Committee Session Hall"],
  },
];

// 2. Road Network Graph (Nodes align with road centerlines on university-map.png)
// [lat, lng] maps to Leaflet L.CRS.Simple bounds [[0,0], [1000, 1000]]
export const GRAPH_NODES = {
  // Selectable Destinations
  "main-gate": { lat: 630.2, lng: 94.6, x: 630.2, y: 94.6, name: "Main Gate", isDestination: true },
  "lee-corbusier": { lat: 614.6, lng: 283.7, x: 614.6, y: 283.7, name: "Lee Corbusier Block", isDestination: true },
  "edison": { lat: 484.4, lng: 289.8, x: 484.4, y: 289.8, name: "Edison Block", isDestination: true },
  "square-one": { lat: 333.3, lng: 378.3, x: 333.3, y: 378.3, name: "Square One Food Court", isDestination: true },
  "aristotle-hostel": { lat: 442.7, lng: 625.4, x: 442.7, y: 625.4, name: "Aristotle Hostel", isDestination: true },
  "nightingale-hostel": { lat: 697.9, lng: 524.7, x: 697.9, y: 524.7, name: "Nightingale Hostel", isDestination: true },
  "martin-luther": { lat: 343.8, lng: 457.6, x: 343.8, y: 457.6, name: "Martin Luther Block", isDestination: true },
  "sports-complex": { lat: 270.8, lng: 115.9, x: 270.8, y: 115.9, name: "Sports Complex & Cafeteria", isDestination: true },

  // Road Waypoints: Main Gate & Car Parking corridor
  "gate_entrance": { lat: 630.2, lng: 146.4, x: 630.2, y: 146.4 },
  "gate_turn_car_park": { lat: 630.2, lng: 195.2, x: 630.2, y: 195.2 },
  "car_park_entry": { lat: 656.2, lng: 222.7, x: 656.2, y: 222.7 },
  "car_park_lane_1": { lat: 671.9, lng: 250.2, x: 671.9, y: 250.2 },
  "car_park_lane_2": { lat: 614.6, lng: 283.7, x: 614.6, y: 283.7 },
  "car_park_lane_3": { lat: 552.1, lng: 320.3, x: 552.1, y: 320.3 },
  "admin_road_corner": { lat: 510.4, lng: 344.7, x: 510.4, y: 344.7 },

  // Road Waypoints: Main Ground curve & Central Boulevard
  "main_ground_curve_1": { lat: 630.2, lng: 204.4, x: 630.2, y: 204.4 },
  "main_ground_curve_2": { lat: 599.0, lng: 225.7, x: 599.0, y: 225.7 },
  "main_ground_curve_3": { lat: 546.9, lng: 253.2, x: 546.9, y: 253.2 },
  "boulevard_edison": { lat: 484.4, lng: 289.8, x: 484.4, y: 289.8 },
  "boulevard_admin_cross": { lat: 411.5, lng: 332.5, x: 411.5, y: 332.5 },

  // Road Waypoints: Central Lawn & Haveli / Mannat Avenue
  "admin_lawn_connector": { lat: 468.8, lng: 363.0, x: 468.8, y: 363.0 },
  "haveli_food_court": { lat: 333.3, lng: 378.3, x: 333.3, y: 378.3 },
  "martin_luther_road": { lat: 343.8, lng: 457.6, x: 343.8, y: 457.6 },
  "mannat_road": { lat: 281.2, lng: 503.4, x: 281.2, y: 503.4 },

  // Road Waypoints: Way to Boys Hostels
  "boys_hostel_fork": { lat: 442.7, lng: 384.4, x: 442.7, y: 384.4 },
  "way_to_boys_hostels_1": { lat: 447.9, lng: 417.9, x: 447.9, y: 417.9 },
  "way_to_boys_hostels_2": { lat: 447.9, lng: 454.5, x: 447.9, y: 454.5 },
  "way_to_boys_hostels_junc": { lat: 447.9, lng: 491.2, x: 447.9, y: 491.2 },

  // Road Waypoints: Hostel access lane to Aristotle Hostel
  "hostel_link_turn": { lat: 500.0, lng: 521.7, x: 500.0, y: 521.7 },
  "hostel_lane_cross": { lat: 557.3, lng: 555.2, x: 557.3, y: 555.2 },
  "aristotle_lane_turn": { lat: 510.4, lng: 585.7, x: 510.4, y: 585.7 },

  // Road Waypoints: Nightingale Hostel
  "nightingale_lane_turn": { lat: 635.4, lng: 488.1, x: 635.4, y: 488.1 },

  // Road Waypoints: Sports complex / Cafeteria
  "sports_complex_rd_1": { lat: 416.7, lng: 213.5, x: 416.7, y: 213.5 },
  "sports_complex_rd_2": { lat: 343.8, lng: 164.7, x: 343.8, y: 164.7 },
  "cafeteria_road": { lat: 270.8, lng: 115.9, x: 270.8, y: 115.9 },
};

export const GRAPH_EDGES = [
  // Main gate entrance
  { from: "main-gate", to: "gate_entrance", weight: 51.8 },
  { from: "gate_entrance", to: "gate_turn_car_park", weight: 48.8 },
  { from: "gate_turn_car_park", to: "main_ground_curve_1", weight: 9.2 },

  // Car park avenue past Lee Corbusier to Admin block
  { from: "gate_turn_car_park", to: "car_park_entry", weight: 37.8 },
  { from: "car_park_entry", to: "car_park_lane_1", weight: 31.7 },
  { from: "car_park_lane_1", to: "car_park_lane_2", weight: 66.4 },
  { from: "car_park_lane_2", to: "lee-corbusier", weight: 1.0 },
  { from: "car_park_lane_2", to: "car_park_lane_3", weight: 72.4 },
  { from: "car_park_lane_3", to: "admin_road_corner", weight: 48.4 },
  { from: "admin_road_corner", to: "admin_lawn_connector", weight: 45.4 },

  // Main ground curve to Edison and Boulevard
  { from: "main_ground_curve_1", to: "main_ground_curve_2", weight: 37.8 },
  { from: "main_ground_curve_2", to: "main_ground_curve_3", weight: 58.9 },
  { from: "main_ground_curve_3", to: "boulevard_edison", weight: 72.6 },
  { from: "boulevard_edison", to: "edison", weight: 1.0 },
  { from: "boulevard_edison", to: "boulevard_admin_cross", weight: 84.4 },
  { from: "boulevard_admin_cross", to: "admin_road_corner", weight: 99.6 },

  // Boulevard towards Sports Complex and Cafeteria
  { from: "boulevard_edison", to: "sports_complex_rd_1", weight: 102.1 },
  { from: "sports_complex_rd_1", to: "sports_complex_rd_2", weight: 87.5 },
  { from: "sports_complex_rd_2", to: "cafeteria_road", weight: 87.7 },
  { from: "cafeteria_road", to: "sports-complex", weight: 1.0 },

  // Admin connector towards Central Lawn & Haveli / Square One
  { from: "admin_lawn_connector", to: "boys_hostel_fork", weight: 33.7 },
  { from: "admin_lawn_connector", to: "haveli_food_court", weight: 136.3 },
  { from: "haveli_food_court", to: "square-one", weight: 1.0 },
  { from: "haveli_food_court", to: "martin_luther_road", weight: 79.9 },
  { from: "martin_luther_road", to: "martin-luther", weight: 1.0 },
  { from: "martin_luther_road", to: "mannat_road", weight: 77.9 },

  // Way to Boys Hostels
  { from: "boys_hostel_fork", to: "way_to_boys_hostels_1", weight: 33.9 },
  { from: "way_to_boys_hostels_1", to: "way_to_boys_hostels_2", weight: 36.6 },
  { from: "way_to_boys_hostels_2", to: "way_to_boys_hostels_junc", weight: 36.7 },
  { from: "way_to_boys_hostels_junc", to: "martin_luther_road", weight: 109.4 },

  // From Way to Boys Hostels to Aristotle Hostel
  { from: "way_to_boys_hostels_junc", to: "hostel_link_turn", weight: 60.3 },
  { from: "hostel_link_turn", to: "hostel_lane_cross", weight: 66.5 },
  { from: "hostel_lane_cross", to: "aristotle_lane_turn", weight: 55.9 },
  { from: "aristotle_lane_turn", to: "aristotle-hostel", weight: 78.4 },

  // Nightingale Hostel
  { from: "hostel_lane_cross", to: "nightingale_lane_turn", weight: 102.5 },
  { from: "nightingale_lane_turn", to: "nightingale-hostel", weight: 72.5 },
];

// 3. Dijkstra Shortest Path Algorithm
export function findShortestPath(startNodeId, endNodeId) {
  const distances = {};
  const previous = {};
  const unvisited = new Set(Object.keys(GRAPH_NODES));

  Object.keys(GRAPH_NODES).forEach((node) => {
    distances[node] = Infinity;
    previous[node] = null;
  });
  distances[startNodeId] = 0;

  while (unvisited.size > 0) {
    let current = null;
    unvisited.forEach((node) => {
      if (current === null || distances[node] < distances[current]) {
        current = node;
      }
    });

    if (current === endNodeId || distances[current] === Infinity) break;
    unvisited.delete(current);

    const neighbors = GRAPH_EDGES.filter(
      (e) => e.from === current || e.to === current
    );

    neighbors.forEach((edge) => {
      const neighbor = edge.from === current ? edge.to : edge.from;
      if (unvisited.has(neighbor)) {
        const alt = distances[current] + edge.weight;
        if (alt < distances[neighbor]) {
          distances[neighbor] = alt;
          previous[neighbor] = current;
        }
      }
    });
  }

  const path = [];
  let curr = endNodeId;
  while (curr) {
    path.unshift(curr);
    curr = previous[curr];
  }
  return path.length > 1 ? path : [];
}

// 4. Anchor points for real GPS Calibration -> Pixel (Affine matrix)
const ANCHORS = [
  { lat: 30.5161, lng: 76.6592, px: [630.2, 94.6] }, // Main Gate
  { lat: 30.5183, lng: 76.6580, px: [484.4, 289.8] }, // Edison
  { lat: 30.5170, lng: 76.6610, px: [333.3, 378.3] }, // Square One
];

export function convertGpsToPixel(lat, lng) {
  let totalWeight = 0;
  let pxY = 0;
  let pxX = 0;

  ANCHORS.forEach((anchor) => {
    const d = Math.hypot(anchor.lat - lat, anchor.lng - lng);
    const weight = 1 / (d + 0.00001);
    totalWeight += weight;
    pxY += anchor.px[0] * weight;
    pxX += anchor.px[1] * weight;
  });

  return [Math.round(pxY / totalWeight), Math.round(pxX / totalWeight)];
}