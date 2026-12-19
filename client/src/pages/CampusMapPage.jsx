// src/pages/CampusMap.jsx
import React, { useState, useEffect } from "react";
import {
  MapContainer,
  ImageOverlay,
  Polygon,
  Polyline,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import Fuse from "fuse.js";
import "leaflet/dist/leaflet.css";

// src mein assets se import hui hai
import campusMapImg from "../assets/university-map.png";

import {
  BUILDINGS,
  GRAPH_NODES,
  findShortestPath,
  convertGpsToPixel,
} from "../data/mapData";

// Dimensions of static image in pixels
const MAP_BOUNDS = [
  [0, 0],
  [1000, 1000],
];

// STEP 2: Assign the imported image module to CAMPUS_IMAGE_URL
const CAMPUS_IMAGE_URL = campusMapImg;

// Custom Leaflet Markers
const userIcon = L.divIcon({
  className: "user-gps-dot",
  html: `<div style="width:16px;height:16px;background:#007bff;border:3px solid white;border-radius:50%;box-shadow:0 0 10px rgba(0,0,0,0.5);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function MapController({ centerPosition }) {
  const map = useMap();
  useEffect(() => {
    if (centerPosition) {
      map.flyTo(centerPosition, 0);
    }
  }, [centerPosition, map]);
  return null;
}

export default function CampusMap({ onNavigate }) {
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [routeFrom, setRouteFrom] = useState("");
  const [routeTo, setRouteTo] = useState("");
  const [activeRoute, setActiveRoute] = useState([]);
  const [userPos, setUserPos] = useState(null);
  const [mapCenter, setMapCenter] = useState(null);

  // Search setup (Fuse.js)
  const fuse = new Fuse(BUILDINGS, {
    keys: ["name", "hallsInside", "description"],
    threshold: 0.3,
  });

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim() === "") {
      setSearchResults([]);
    } else {
      const results = fuse.search(val).map((res) => res.item);
      setSearchResults(results);
    }
  };

  const selectSearchResult = (building) => {
    setSelectedBuilding(building);
    // Polygon centroid calculation
    const avgY = building.polygon.reduce((acc, p) => acc + p[0], 0) / building.polygon.length;
    const avgX = building.polygon.reduce((acc, p) => acc + p[1], 0) / building.polygon.length;
    setMapCenter([avgY, avgX]);
    setSearchResults([]);
    setSearchQuery(building.name);
  };

  const handleRouteCompute = () => {
    if (!routeFrom || !routeTo) return;
    const pathIds = findShortestPath(routeFrom, routeTo);
    const pathCoords = pathIds.map((id) => [GRAPH_NODES[id].lat, GRAPH_NODES[id].lng]);
    setActiveRoute(pathCoords);
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const px = convertGpsToPixel(pos.coords.latitude, pos.coords.longitude);
        setUserPos(px);
        setMapCenter(px);
      },
      () => alert("Unable to retrieve position. Ensure location permissions are enabled.")
    );
  };

  const filteredBuildings = BUILDINGS.filter(
    (b) => filterType === "all" || b.type === filterType
  );

  return (
    <div style={{ position: "relative", height: "calc(100vh - 76px)", width: "100%" }}>
      {/* Top Floating Controls */}
      <div style={{ position: "absolute", top: 16, left: 16, right: 16, zIndex: 1000, display: "flex", flexWrap: "wrap", gap: 10 }}>
        {/* Search */}
        <div style={{ position: "relative", flex: 1, minWidth: 260 }}>
          <input
            type="text"
            placeholder="Search buildings or halls (e.g. Pierre Hall)..."
            value={searchQuery}
            onChange={handleSearch}
            style={{ width: "100%", height: 44, padding: "0 14px", borderRadius: 8, border: "1px solid #ccc", background: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}
          />
          {searchResults.length > 0 && (
            <div style={{ position: "absolute", top: 48, left: 0, right: 0, background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 4px 12px rgba(0,0,0,0.15)", zIndex: 1001 }}>
              {searchResults.map((b) => (
                <div
                  key={b.id}
                  onClick={() => selectSearchResult(b)}
                  style={{ padding: "10px 14px", borderBottom: "1px solid #eee", cursor: "pointer" }}
                >
                  <strong>{b.name}</strong>
                  <small style={{ display: "block", color: "#666" }}>{b.hallsInside.join(", ") || b.type}</small>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Category Filters */}
        <div style={{ display: "flex", gap: 6, background: "#fff", padding: 4, borderRadius: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
          {["all", "academic", "hostel", "food"].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              style={{
                border: 0,
                padding: "6px 12px",
                borderRadius: 6,
                background: filterType === type ? "#C90012" : "transparent",
                color: filterType === type ? "#fff" : "#333",
                fontWeight: 600,
                fontSize: 12,
                textTransform: "capitalize",
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Leaflet Map Engine */}
      <MapContainer
        crs={L.CRS.Simple}
        bounds={MAP_BOUNDS}
        maxBounds={MAP_BOUNDS}
        boundsOptions={{ padding: [0, 0] }}
        minZoom={-1}
        maxZoom={2}
        style={{ height: "100%", width: "100%", background: "#1a1a1a" }}
      >
        <MapController centerPosition={mapCenter} />
        <ImageOverlay url={CAMPUS_IMAGE_URL} bounds={MAP_BOUNDS} />

        {/* Building Polygons */}
        {filteredBuildings.map((b) => (
          <Polygon
            key={b.id}
            positions={b.polygon}
            pathOptions={{ color: "#e7814d", fillColor: "#e7814d", fillOpacity: 0.4 }}
            eventHandlers={{
              click: () => setSelectedBuilding(b),
            }}
          />
        ))}

        {/* Dijkstra Route Line */}
        {activeRoute.length > 0 && (
          <>
            <Polyline positions={activeRoute} pathOptions={{ color: "#ffffff", weight: 8, opacity: 0.85 }} />
            <Polyline positions={activeRoute} pathOptions={{ color: "#e63946", weight: 5, dashArray: "10, 8" }} />
          </>
        )}

        {/* User GPS Location Marker */}
        {userPos && <Marker position={userPos} icon={userIcon} />}
      </MapContainer>

      {/* Locate Me Floating Action Button */}
      <button
        onClick={handleLocateMe}
        style={{
          position: "absolute",
          bottom: selectedBuilding ? 240 : 24,
          right: 20,
          zIndex: 1000,
          height: 48,
          padding: "0 16px",
          borderRadius: 24,
          border: 0,
          background: "#C90012",
          color: "#fff",
          fontWeight: 700,
          boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
        }}
      >
        ðŸ“ Locate Me
      </button>

      {/* Wayfinding Drawer */}
      <div style={{ position: "absolute", bottom: selectedBuilding ? 240 : 24, left: 20, zIndex: 1000, background: "#fff", padding: 12, borderRadius: 8, boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
          <select value={routeFrom} onChange={(e) => setRouteFrom(e.target.value)} style={{ padding: 6, borderRadius: 4, border: "1px solid #ccc" }}>
            <option value="">Select Origin...</option>
            {Object.entries(GRAPH_NODES)
              .filter(([_, node]) => node.isDestination)
              .map(([id, node]) => (
                <option key={id} value={id}>{node.name}</option>
              ))}
          </select>
          <select value={routeTo} onChange={(e) => setRouteTo(e.target.value)} style={{ padding: 6, borderRadius: 4, border: "1px solid #ccc" }}>
            <option value="">Select Destination...</option>
            {Object.entries(GRAPH_NODES)
              .filter(([_, node]) => node.isDestination)
              .map(([id, node]) => (
                <option key={id} value={id}>{node.name}</option>
              ))}
          </select>
          <button onClick={handleRouteCompute} style={{ background: "#C90012", color: "#fff", border: 0, borderRadius: 4, padding: "0 12px" }}>
            Go
          </button>
        </div>
      </div>

      {/* Mobile Bottom Sheet for Selected Building */}
      {selectedBuilding && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 1001,
            background: "#fff",
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
            padding: 20,
            boxShadow: "0 -4px 20px rgba(0,0,0,0.2)",
            maxHeight: "35vh",
            overflowY: "auto",
          }}
        >
          <button
            onClick={() => setSelectedBuilding(null)}
            style={{ float: "right", border: 0, background: "transparent", fontSize: 18, cursor: "pointer" }}
          >
            âœ•
          </button>
          <h2 style={{ margin: "0 0 8px 0", color: "#C90012" }}>{selectedBuilding.name}</h2>
          <p style={{ margin: "0 0 12px 0", color: "#555", fontSize: 13 }}>{selectedBuilding.description}</p>
          {selectedBuilding.hallsInside.length > 0 && (
            <div>
              <strong>Halls inside:</strong>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
                {selectedBuilding.hallsInside.map((hall) => (
                  <span key={hall} style={{ background: "#FFF0F1", color: "#C90012", padding: "4px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>
                    {hall}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
