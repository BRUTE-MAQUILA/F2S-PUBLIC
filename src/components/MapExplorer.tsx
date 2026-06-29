import React, { useState, useEffect } from "react";
import {
  Map, AlertTriangle, CheckCircle, Navigation, Info, ThumbsUp,
  Calendar, Clock, MessageSquare, ShieldAlert, Sparkles, Filter,
  ChevronRight, Train, Bike, Building2, Flame, Wind, Eye, Layers
} from "lucide-react";
import { CivicIssue, SeverityLevel } from "../types";

// 3D Building structures representing GIS landmarks in Verdant City
const buildingsList = [
  // Sector 2 (Top-Left, Business District)
  { x: 100, y: 140, w: 35, d: 15, h: 90, color: "#1e293b", hasWindows: true, name: "Oracle Corporate Tech" },
  { x: 180, y: 180, w: 45, d: 20, h: 120, color: "#0f172a", hasWindows: true, name: "Aero Tower Complex" },
  { x: 280, y: 150, w: 40, d: 18, h: 80, color: "#334155", hasWindows: true, name: "Zenith Business Hub" },

  // Sector 1 (Top-Right, Residential Sector)
  { x: 470, y: 140, w: 35, d: 15, h: 55, color: "#475569", hasWindows: true, name: "Amber Heights Residency" },
  { x: 550, y: 170, w: 40, d: 18, h: 65, color: "#64748b", hasWindows: true, name: "Verdant Condos" },
  { x: 690, y: 130, w: 30, d: 12, h: 50, color: "#334155", hasWindows: true, name: "Skyview Apartments" },

  // Sector 4 (Industrial Sector)
  { x: 110, y: 320, w: 50, d: 20, h: 45, color: "#374151", hasWindows: false, name: "Steel Works Foundry" },
  { x: 230, y: 340, w: 45, d: 18, h: 35, color: "#1f2937", hasWindows: false, name: "Grid Switch Substation" },
  { x: 320, y: 300, w: 40, d: 15, h: 55, color: "#4b5563", hasWindows: false, name: "Hydraulic Reservoir B" },

  // Sector 3 (Waterfront & Recreation)
  { x: 460, y: 330, w: 35, d: 15, h: 35, color: "#0d9488", hasWindows: false, name: "Water Purification Central" },
  { x: 530, y: 340, w: 45, d: 20, h: 40, color: "#0f172a", hasWindows: true, name: "Port Authority Building" },
  { x: 630, y: 310, w: 35, d: 15, h: 30, color: "#1e293b", hasWindows: false, name: "Maritime Yacht Pavilion" },

  // Center (Civic Center Area)
  { x: 370, y: 250, w: 60, d: 25, h: 45, color: "#059669", hasWindows: true, name: "Verdant City Hall" }
];

// Reusable Google Maps 3D-styled Isometric Pin Marker
const Google3DMarker = ({
  x,
  y,
  color,
  isEmergency,
  severity,
  category,
  onClick,
}: {
  key?: string | number;
  x: number;
  y: number;
  color: string;
  isEmergency: boolean;
  severity: SeverityLevel;
  category: string;
  onClick: () => void;
}) => {
  // Determine severity ground halo details
  const getGroundRingColor = () => {
    switch (severity) {
      case "Minor": return "#eab308";
      case "Moderate": return "#f97316";
      case "High": return "#ef4444";
      case "Critical": return "#dc2626";
      default: return "#10b981";
    }
  };

  const ringRadius = severity === "Critical" ? 20 : severity === "High" ? 15 : severity === "Moderate" ? 11 : 8;

  return (
    <g
      transform={`translate(${x}, ${y})`}
      className="cursor-pointer group animate-[fadeIn_0.5s_ease-out]"
      onClick={onClick}
    >
      {/* Ground Ring (Simulating placement on 3D plane) */}
      <ellipse
        cx={0}
        cy={0}
        rx={ringRadius * 1.5}
        ry={ringRadius * 0.65}
        fill="none"
        stroke={getGroundRingColor()}
        strokeWidth={severity === "Critical" ? "2" : "1.2"}
        strokeDasharray={severity === "Critical" ? "none" : "3 2"}
        opacity={severity === "Critical" ? "0.85" : "0.5"}
        className={severity === "Critical" || isEmergency ? "animate-pulse" : ""}
      />

      {/* Outer Ground Pulse Ring for Critical */}
      {(severity === "Critical" || isEmergency) && (
        <ellipse
          cx={0}
          cy={0}
          rx={ringRadius * 2.8}
          ry={ringRadius * 1.2}
          fill="none"
          stroke={getGroundRingColor()}
          strokeWidth="1.2"
          opacity="0.4"
          className="animate-ping origin-center"
        />
      )}

      {/* Tactile Contact Drop Shadow on the floor */}
      <ellipse
        cx={0}
        cy={1}
        rx={11}
        ry={4.5}
        fill="#020617"
        opacity="0.65"
        className="group-hover:scale-75 group-hover:opacity-30 transition-all duration-300 origin-center"
      />

      {/* 3D Model Floating Wrapper */}
      <g className="transition-transform duration-300 ease-out group-hover:-translate-y-2.5 origin-center">
        {category === "Emergency Services" || isEmergency ? (
          /* ========================================================
             EMERGENCY SERVICES (🚨): 3D FLASHING SIREN BEACON
             ======================================================== */
          <g>
            {/* Chrome Base Pedestal */}
            <path d="M -11 -2 A 11 4 0 0 0 11 -2 L 11 1 A 11 4 0 0 1 -11 1 Z" fill="#475569" stroke="#1e293b" strokeWidth="0.5" />
            <ellipse cx={0} cy={-2} rx={11} ry={4} fill="url(#chrome-gradient)" stroke="#1e293b" strokeWidth="0.5" />
            
            {/* Glossy Red Lens Dome */}
            <path d="M -8 -2 A 8 3 0 0 0 8 -2 L 8 -14 C 8 -21, -8 -21, -8 -14 Z" fill="url(#red-siren-gradient)" stroke="#b91c1c" strokeWidth="0.5" />
            {/* Glass Lens Reflection Specular Highlight */}
            <path d="M -4 -12 A 3 6 0 0 1 -1 -6" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
            {/* Flashing yellow internal core bulb */}
            <circle cx={0} cy={-8} r={2.5} fill="#fef08a" className="animate-pulse" />
          </g>
        ) : category === "Road Infrastructure" ? (
          /* ========================================================
             ROAD INFRASTRUCTURE (🛣): 3D TRAFFIC WARNING CONE
             ======================================================== */
          <g>
            {/* Base block in isometric view */}
            <path d="M -11 -2 L 0 2 L 11 -2 L 0 -6 Z" fill="#ea580c" stroke="#9a3412" strokeWidth="0.5" />
            <path d="M -11 -2 L 0 2 L 0 0 L -11 -4 Z" fill="#c2410c" />
            <path d="M 0 2 L 11 -2 L 11 -4 L 0 0 Z" fill="#9a3412" />

            {/* Cone Main Extrusion Body */}
            {/* Left face darker, right face lighter */}
            <path d="M -6.5 -3 L 0 -22 L 0 -1 L -6.5 -3 Z" fill="#ea580c" />
            <path d="M 6.5 -3 L 0 -22 L 0 -1 L 6.5 -3 Z" fill="#f97316" />

            {/* Upper White Strip */}
            <path d="M -4 -10.5 L 0 -17 L 0 -14.5 L -3.2 -9.5 Z" fill="#cbd5e1" />
            <path d="M 4 -10.5 L 0 -17 L 0 -14.5 L 3.2 -9.5 Z" fill="#f8fafc" />

            {/* Lower White Strip */}
            <path d="M -5.3 -6.5 L 0 -11.5 L 0 -9.5 L -4.8 -5.5 Z" fill="#cbd5e1" />
            <path d="M 5.3 -6.5 L 0 -11.5 L 0 -9.5 L 4.8 -5.5 Z" fill="#f8fafc" />

            {/* Little top light node */}
            <circle cx={0} cy={-23} r={1.5} fill="#facc15" stroke="#ca8a04" strokeWidth="0.5" />
          </g>
        ) : category === "Water Supply" ? (
          /* ========================================================
             WATER SUPPLY (💧): 3D WATER VALVE TANK CAPSULE
             ======================================================== */
          <g>
            {/* Bottom Support Pedestal */}
            <path d="M -9 -2 A 9 3 0 0 0 9 -2 L 9 0 A 9 3 0 0 1 -9 0 Z" fill="#334155" />
            <ellipse cx={0} cy={-2} rx={9} ry={3} fill="#475569" stroke="#1e293b" strokeWidth="0.5" />

            {/* Glass capsule body */}
            <path d="M -8 -2 L -8 -18 A 8 3 0 0 1 8 -18 L 8 -2 A 8 3 0 0 1 -8 -2 Z" fill="none" stroke="#64748b" strokeWidth="0.5" />
            <rect x="-8" y="-18" width="16" height="16" fill="url(#chrome-gradient)" opacity="0.15" />

            {/* Fluid/Water level inside */}
            <path d="M -7 -2 L -7 -12 A 7 2.5 0 0 1 7 -12 L 7 -2 A 7 2.5 0 0 1 -7 -2 Z" fill="url(#water-sphere-gradient)" opacity="0.8" />
            <ellipse cx={0} cy="-12" rx={7} ry={2.5} fill="#38bdf8" opacity="0.9" />

            {/* Metal cap and turn-valve on top */}
            <path d="M -8 -18 A 8 3 0 0 1 8 -18 L 8 -20 A 8 3 0 0 0 -8 -20 Z" fill="#475569" stroke="#1e293b" />
            <ellipse cx={0} cy={-20} rx={8} ry={2.5} fill="#64748b" />
            {/* Valve wheel handle */}
            <ellipse cx={0} cy={-23} rx={4.5} ry={1.5} fill="none" stroke="#ef4444" strokeWidth="1.2" />
            <line x1={0} y1={-20} x2={0} y2={-23} stroke="#334155" strokeWidth="1.5" />
          </g>
        ) : category === "Power Grid" ? (
          /* ========================================================
             POWER GRID (⚡): 3D ELECTRIC TRANSFORMER CORE
             ======================================================== */
          <g>
            {/* Concrete Pad Foundation */}
            <path d="M -11 -1 L 0 3 L 11 -1 L 0 -5 Z" fill="#64748b" stroke="#334155" strokeWidth="0.5" />
            <path d="M -11 -1 L 0 3 L 0 5 L -11 1 Z" fill="#475569" />
            <path d="M 0 3 L 11 -1 L 11 1 L 0 5 Z" fill="#334155" />

            {/* Left Shaded Face of Block */}
            <path d="M -9 -3 L 0 0 L 0 -19 L -9 -22 Z" fill="#451a03" stroke="#1e1b4b" strokeWidth="0.5" />
            {/* Right Lighted Face of Block */}
            <path d="M 0 0 L 9 -3 L 9 -22 L 0 -19 Z" fill="#78350f" stroke="#1e1b4b" strokeWidth="0.5" />
            {/* Top Face of Block */}
            <path d="M -9 -22 L 0 -19 L 9 -22 L 0 -25 Z" fill="url(#power-crystal-gradient)" stroke="#ca8a04" strokeWidth="0.5" />

            {/* Glowing Lightning emblem on side */}
            <polygon points="-4,-11 -1,-11 -3,-6 1,-6 -2,-2 1,-12" fill="#fef08a" transform="translate(4, -4) scale(0.6)" opacity="0.9" />

            {/* Wire terminal bushings on top */}
            <line x1={-4} y1={-22} x2={-4} y2={-26} stroke="#ef4444" strokeWidth="1.2" />
            <line x1={0} y1={-20} x2={0} y2={-24} stroke="#ef4444" strokeWidth="1.2" />
            <line x1={4} y1={-22} x2={4} y2={-26} stroke="#ef4444" strokeWidth="1.2" />

            {/* Yellow glow light on top center */}
            <circle cx={0} cy={-28} r={2} fill="#fbbf24" className="animate-pulse" />
          </g>
        ) : (
          /* ========================================================
             SANITATION / OTHER (🗑): 3D RECYCLING DUMPSTER DOME
             ======================================================== */
          <g>
            {/* Wheels */}
            <circle cx="-5" cy="0" r="1.5" fill="#0f172a" />
            <circle cx="5" cy="0" r="1.5" fill="#0f172a" />

            {/* Left Side Dumpster Face */}
            <path d="M -9 -2 L 0 1 L 0 -15 L -9 -18 Z" fill="#166534" />
            {/* Right Side Dumpster Face */}
            <path d="M 0 1 L 9 -2 L 9 -18 L 0 -15 Z" fill="#15803d" />
            {/* Slanted dual Lids */}
            <path d="M -9 -18 L 0 -15 L 0 -17 L -9 -20 Z" fill="#374151" />
            <path d="M 0 -15 L 9 -18 L 9 -20 L 0 -17 Z" fill="#4b5563" />

            {/* White recycling visual arrows */}
            <circle cx="0" cy="-7" r="2.5" fill="none" stroke="#4ade80" strokeWidth="1" strokeDasharray="2 1.5" />
          </g>
        )}
      </g>

      {/* Floating Category Label & Interaction Tooltip */}
      <g className="opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
        {/* Soft back blur for text readability */}
        <rect
          x={-55}
          y={-50}
          width={110}
          height={20}
          rx={6}
          fill="#0f172a"
          stroke="#1e293b"
          strokeWidth="1.5"
          className="drop-shadow-xl"
        />
        <text
          x={0}
          y={-37}
          fill="#ffffff"
          fontSize="9.5"
          fontWeight="bold"
          textAnchor="middle"
        >
          {category.replace(" Department", "").replace(" Infrastructure", "")}
        </text>
      </g>
    </g>
  );
};

interface MapExplorerProps {
  issues: CivicIssue[];
  userId: string;
  onUpvote: (id: string) => void;
  onVerify: (id: string, status: "Exists" | "Resolved" | "Fake" | "Active") => void;
  onAddComment: (id: string, commentText: string) => void;
}

export default function MapExplorer({
  issues,
  userId,
  onUpvote,
  onVerify,
  onAddComment,
}: MapExplorerProps) {
  const [selectedIssue, setSelectedIssue] = useState<CivicIssue | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [mapType, setMapType] = useState<"default" | "satellite" | "terrain">("satellite");
  const [showLayersPanel, setShowLayersPanel] = useState(false);
  const [showStreetViewModal, setShowStreetViewModal] = useState(false);
  const [showStyleConsole, setShowStyleConsole] = useState(false);
  const [panAngle, setPanAngle] = useState(180);
  const [streetViewOverlay, setStreetViewOverlay] = useState(true);
  const [activeLayers, setActiveLayers] = useState({
    roads: true,
    waterGrid: false,
    powerLines: false,
    buildings3D: true,
    publicTransport: false,
    traffic: true, // Let traffic highlight be active initially for dynamic colors
    bicycling: false,
    streetView: false,
    wildfires: false,
    airQuality: false,
  });

  // Google Maps Style JSON state
  const defaultStyleJson = `[
  {
    "featureType": "all",
    "elementType": "geometry",
    "stylers": [
      { "color": "#020617" }
    ]
  },
  {
    "featureType": "road",
    "elementType": "geometry",
    "stylers": [
      { "color": "#111827" }
    ]
  },
  {
    "featureType": "water",
    "elementType": "geometry",
    "stylers": [
      { "color": "#082f49" }
    ]
  },
  {
    "featureType": "poi",
    "elementType": "geometry",
    "stylers": [
      { "color": "#1e293b" }
    ]
  }
]`;

  const [styleJson, setStyleJson] = useState(defaultStyleJson);
  const [styleError, setStyleError] = useState<string | null>(null);
  const [mapTheme, setMapTheme] = useState({
    landColor: "#020617",
    roadColor: "#111827",
    waterColor: "#082f49",
    poiColor: "#1e293b",
  });

  // Parse JSON style in real time
  useEffect(() => {
    try {
      const parsed = JSON.parse(styleJson);
      if (Array.isArray(parsed)) {
        let land = "#020617";
        let road = "#111827";
        let water = "#082f49";
        let poi = "#1e293b";

        parsed.forEach((rule: any) => {
          const feature = rule.featureType;
          const stylers = rule.stylers || [];
          const colorStyler = stylers.find((s: any) => s.color);
          if (colorStyler) {
            if (feature === "all") land = colorStyler.color;
            if (feature === "road") road = colorStyler.color;
            if (feature === "water") water = colorStyler.color;
            if (feature === "poi") poi = colorStyler.color;
          }
        });

        setMapTheme({
          landColor: land,
          roadColor: road,
          waterColor: water,
          poiColor: poi,
        });
        setStyleError(null);
      }
    } catch (err: any) {
      setStyleError(err.message || "Invalid JSON structure");
    }
  }, [styleJson]);

  // Route Planner state
  const [routeStart, setRouteStart] = useState("");
  const [routeDest, setRouteDest] = useState("");
  const [routeAdvisory, setRouteAdvisory] = useState<{
    safe: boolean;
    alternativeRouteSuggested: boolean;
    hazardsFound: any[];
    aiReport: string;
  } | null>(null);
  const [isCalculatingRoute, setIsCalculatingRoute] = useState(false);
  const [activeRoutePath, setActiveRoutePath] = useState<string | null>(null);

  // New Comment state
  const [commentText, setCommentText] = useState("");

  const categories = [
    "All",
    "Road Infrastructure",
    "Water Supply",
    "Power Grid",
    "Emergency Services",
    "Sanitation Department"
  ];

  // Map virtual locations to names for the dropdown
  const routeLocations = [
    { name: "Sector 2 Tech Park (Top-Left)", x: 20, y: 25 },
    { name: "Sector 1 Market Square (Top-Right)", x: 65, y: 30 },
    { name: "Sector 3 Waterfront Recreation (Bottom-Right)", x: 75, y: 70 },
    { name: "Sector 4 Heavy Industrial (Bottom-Left)", x: 25, y: 75 },
    { name: "Verdant City Central Civic Center", x: 50, y: 48 },
  ];

  // Filter issues based on selections
  const filteredIssues = issues.filter((issue) => {
    if (categoryFilter === "All") return true;
    return issue.category === categoryFilter;
  });

  // Calculate size based on severity
  const getMarkerRadius = (severity: SeverityLevel) => {
    switch (severity) {
      case "Minor": return 8;
      case "Moderate": return 12;
      case "High": return 16;
      case "Critical": return 22;
      default: return 12;
    }
  };

  // Calculate color based on report votes (heat)
  const getMarkerColor = (upvotes: number, isEmergency: boolean) => {
    if (isEmergency) return "#ef4444"; // Emergency is bright pulsing red
    if (upvotes >= 40) return "#991b1b"; // Dark Red (Hotspot)
    if (upvotes >= 20) return "#dc2626"; // Red (Many reports)
    if (upvotes >= 10) return "#f97316"; // Orange (Medium reports)
    return "#eab308"; // Yellow (Few reports)
  };

  // Route calculation simulation with actual backend API support
  const handleCalculateRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!routeStart || !routeDest) return;

    setIsCalculatingRoute(true);
    setRouteAdvisory(null);

    // Pick coordinates to plot a beautiful SVG line
    const startLoc = routeLocations.find((l) => l.name === routeStart);
    const destLoc = routeLocations.find((l) => l.name === routeDest);

    if (startLoc && destLoc) {
      // Simulate simple Bezier path
      const pathStr = `M ${startLoc.x * 8},${startLoc.y * 5} Q ${(startLoc.x + destLoc.x)/2 * 8},${Math.min(startLoc.y, destLoc.y) * 4} ${destLoc.x * 8},${destLoc.y * 5}`;
      setActiveRoutePath(pathStr);
    }

    try {
      const res = await fetch("/api/route-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start: routeStart, destination: routeDest })
      });
      const data = await res.json();
      setRouteAdvisory(data);
    } catch (err) {
      console.error("Routing API failure, simulating...", err);
    } finally {
      setIsCalculatingRoute(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8" id="map-explorer-container">
      {/* Header and Filter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
            <Map className="w-8 h-8 text-emerald-600" />
            Live Civic Operations Map
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Real-time geospatial visualization of Verdant City emergency grids, pipelines, and citizen reports.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2.5 items-center">
          <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1.5 mr-2">
            <Filter className="w-3.5 h-3.5" />
            Category Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                categoryFilter === cat
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-600"
              }`}
            >
              {cat.replace(" Department", "").replace(" Infrastructure", "")}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* INTERACTIVE VECTOR MAP PORTAL */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-slate-900 rounded-3xl p-6 shadow-xl border border-slate-800 relative overflow-hidden">
            {/* Sector Labels overlay */}
            <div className="absolute top-4 left-6 flex gap-4 text-[10px] font-mono text-slate-400 select-none z-10 bg-slate-900/50 backdrop-blur-sm p-1.5 rounded border border-slate-800">
              <span className="text-sky-400">● Water Grid Active</span>
              <span className="text-amber-400">● Power Grid Active</span>
              <span className="text-slate-300">● Main Roads Active</span>
            </div>

            {/* Map Grid Container */}
            <div 
              style={{ backgroundColor: mapTheme.landColor }}
              className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-slate-800 transition-colors duration-500"
            >
              {/* Background blueprint grid */}
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1.5px)] [background-size:24px_24px] opacity-35" />

              {/* Vector Layer System */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  {/* Chrome Metal finish gradient */}
                  <linearGradient id="chrome-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="50%" stopColor="#cbd5e1" />
                    <stop offset="100%" stopColor="#475569" />
                  </linearGradient>
                  {/* Red Siren Gloss Gradient */}
                  <linearGradient id="red-siren-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="100%" stopColor="#991b1b" />
                  </linearGradient>
                  {/* Water Sphere Gradient */}
                  <radialGradient id="water-sphere-gradient" cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0369a1" />
                  </radialGradient>
                  {/* Power Crystal Gradient */}
                  <linearGradient id="power-crystal-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#eab308" />
                    <stop offset="100%" stopColor="#ca8a04" />
                  </linearGradient>
                  {/* Wildfire Glow Gradient */}
                  <radialGradient id="wildfire-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
                    <stop offset="50%" stopColor="#f97316" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#7f1d1d" stopOpacity="0" />
                  </radialGradient>
                  {/* AQI Unhealthy Gradient */}
                  <radialGradient id="aqi-unhealthy-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
                  </radialGradient>
                  {/* AQI Good Gradient */}
                  <radialGradient id="aqi-good-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* WATER WATERFRONT BAY AREA */}
                <path
                  d="M 400,500 C 500,420 600,440 800,340 L 800,500 Z"
                  fill={mapTheme.waterColor}
                  opacity="0.8"
                  className="transition-all duration-500"
                />

                {/* Sector Boundaries */}
                <line x1="400" y1="0" x2="400" y2="500" stroke={mapTheme.poiColor} strokeDasharray="6 6" strokeWidth="1" opacity="0.6" />
                <line x1="0" y1="250" x2="800" y2="250" stroke={mapTheme.poiColor} strokeDasharray="6 6" strokeWidth="1" opacity="0.6" />

                {/* Sector Labels in background */}
                <text x="30" y="45" fill="#475569" className="text-[10px] font-mono select-none tracking-widest font-bold" opacity="0.5">SECTOR 2 (BUSINESS)</text>
                <text x="430" y="45" fill="#475569" className="text-[10px] font-mono select-none tracking-widest font-bold" opacity="0.5">SECTOR 1 (RESIDENTIAL)</text>
                <text x="30" y="475" fill="#475569" className="text-[10px] font-mono select-none tracking-widest font-bold" opacity="0.5">SECTOR 4 (INDUSTRIAL)</text>
                <text x="430" y="475" fill="#475569" className="text-[10px] font-mono select-none tracking-widest font-bold" opacity="0.5">SECTOR 3 (WATERFRONT)</text>

                {/* SATELLITE MAP TYPE BACKGROUND DECORATION */}
                {mapType === "satellite" && (
                  <g id="satellite-mesh-overlay" opacity="0.15">
                    <circle cx="400" cy="250" r="180" fill="none" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="4 20" />
                    <circle cx="400" cy="250" r="320" fill="none" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="2 15" />
                    <line x1="400" y1="250" x2="680" y2="150" stroke="#06b6d4" strokeWidth="0.5" />
                    {/* Stars / Radar nodes */}
                    <circle cx="120" cy="80" r="1" fill="#fff" />
                    <circle cx="680" cy="110" r="1" fill="#fff" />
                    <circle cx="150" cy="390" r="1" fill="#fff" />
                    <circle cx="620" cy="430" r="1.5" fill="#fff" />
                  </g>
                )}

                {/* TERRAIN MAP TYPE TOPOGRAPHIC CONTOURS */}
                {mapType === "terrain" && (
                  <g id="terrain-contours-overlay" opacity="0.12">
                    <path d="M 50,150 Q 120,120 180,160 T 320,130" fill="none" stroke="#94a3b8" strokeWidth="1" />
                    <path d="M 40,160 Q 110,130 170,170 T 310,140" fill="none" stroke="#94a3b8" strokeWidth="0.8" />
                    <path d="M 30,170 Q 100,140 160,180 T 300,150" fill="none" stroke="#94a3b8" strokeWidth="0.6" />
                    <path d="M 600,80 Q 660,120 720,90 T 780,130" fill="none" stroke="#94a3b8" strokeWidth="1" />
                    <path d="M 590,90 Q 650,130 710,100 T 770,140" fill="none" stroke="#94a3b8" strokeWidth="0.8" />
                  </g>
                )}

                {/* ROAD LAYER */}
                {activeLayers.roads && (
                  <g id="road-layer" opacity="0.3">
                    {/* Ring Expressway */}
                    <rect x="80" y="50" width="640" height="400" rx="40" fill="none" stroke={mapTheme.roadColor} strokeWidth="14" />
                    <rect x="80" y="50" width="640" height="400" rx="40" fill="none" stroke={mapTheme.poiColor} strokeWidth="1.5" strokeDasharray="8 8" />
                    {/* Core Grid */}
                    <line x1="150" y1="50" x2="150" y2="450" stroke={mapTheme.roadColor} strokeWidth="10" />
                    <line x1="650" y1="50" x2="650" y2="450" stroke={mapTheme.roadColor} strokeWidth="10" />
                    <line x1="80" y1="210" x2="720" y2="210" stroke={mapTheme.roadColor} strokeWidth="10" />
                    <line x1="80" y1="350" x2="720" y2="350" stroke={mapTheme.roadColor} strokeWidth="10" />
                    {/* Center intersection */}
                    <circle cx="400" cy="250" r="18" fill={mapTheme.poiColor} />
                  </g>
                )}

                {/* TRAFFIC LAYER OVERLAY */}
                {activeLayers.traffic && (
                  <g id="traffic-layer" opacity="0.75" pointerEvents="none">
                    {/* Ring Expressway Traffic flow */}
                    <rect x="80" y="50" width="640" height="400" rx="40" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="180 120" strokeDashoffset="45" />
                    <rect x="80" y="50" width="640" height="400" rx="40" fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="80 160" strokeDashoffset="240" />
                    <rect x="80" y="50" width="640" height="400" rx="40" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="40 280" strokeDashoffset="380" className="animate-pulse" />
                    {/* Grid lines Traffic */}
                    <line x1="150" y1="50" x2="150" y2="450" stroke="#10b981" strokeWidth="2" strokeDasharray="30 20" />
                    <line x1="650" y1="50" x2="650" y2="450" stroke="#ef4444" strokeWidth="2" strokeDasharray="15 15" />
                    <line x1="80" y1="210" x2="720" y2="210" stroke="#f97316" strokeWidth="2" strokeDasharray="40 30" />
                  </g>
                )}

                {/* PUBLIC TRANSPORT RAIL TRACKS */}
                {activeLayers.publicTransport && (
                  <g id="transit-layer" opacity="0.8" pointerEvents="none">
                    <path d="M 20,400 L 780,100" fill="none" stroke="#a855f7" strokeWidth="3" />
                    <path d="M 20,400 L 780,100" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="6 6" />
                    <circle cx="200" cy="318" r="5" fill="#a855f7" stroke="#fff" strokeWidth="1" />
                    <text x="200" y="308" fill="#c084fc" fontSize="7.5" fontWeight="bold" textAnchor="middle">S2 Hub Station</text>
                    <circle cx="480" cy="214" r="5" fill="#a855f7" stroke="#fff" strokeWidth="1" />
                    <text x="480" y="204" fill="#c084fc" fontSize="7.5" fontWeight="bold" textAnchor="middle">S1 Central Transit</text>
                  </g>
                )}

                {/* BICYCLING LANES */}
                {activeLayers.bicycling && (
                  <g id="bicycling-layer" opacity="0.8" pointerEvents="none">
                    <path d="M 120,450 L 120,250 C 120,180 200,150 400,150 L 780,150" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5 3" />
                    <circle cx="120" cy="350" r="3.5" fill="#10b981" stroke="#fff" strokeWidth="0.5" />
                    <text x="132" y="353" fill="#34d399" fontSize="6.5" fontWeight="bold">Verdant Green Path</text>
                  </g>
                )}

                {/* STREET VIEW COVERAGE GLOW */}
                {activeLayers.streetView && (
                  <g id="streetview-coverage-layer" opacity="0.85">
                    <rect x="80" y="50" width="640" height="400" rx="40" fill="none" stroke="#06b6d4" strokeWidth="2.5" opacity="0.6" />
                    <line x1="150" y1="50" x2="150" y2="450" stroke="#06b6d4" strokeWidth="2.5" opacity="0.6" />
                    <line x1="650" y1="50" x2="650" y2="450" stroke="#06b6d4" strokeWidth="2.5" opacity="0.6" />
                    <line x1="80" y1="210" x2="720" y2="210" stroke="#06b6d4" strokeWidth="2.5" opacity="0.6" />
                    <line x1="80" y1="350" x2="720" y2="350" stroke="#06b6d4" strokeWidth="2.5" opacity="0.6" />
                    {/* Interactive Street View Camera Hotspot */}
                    <g className="cursor-pointer hover:scale-125 transition-transform" onClick={() => setShowStreetViewModal(true)}>
                      <circle cx="400" cy="210" r="8" fill="#0284c7" stroke="#ffffff" strokeWidth="1.2" />
                      <circle cx="400" cy="210" r="3" fill="#ffffff" />
                      <text x="400" y="196" fill="#38bdf8" fontSize="7.5" fontWeight="black" textAnchor="middle" className="drop-shadow">CLICK CAMERA</text>
                    </g>
                  </g>
                )}

                {/* WILDFIRE HAZARDS */}
                {activeLayers.wildfires && (
                  <g id="wildfire-hazards-layer" opacity="0.4">
                    <circle cx="680" cy="180" r="45" fill="url(#wildfire-grad)" className="animate-pulse" />
                    <g transform="translate(680, 180) scale(0.6)">
                      <polygon points="0,-12 3,-3 11,-3 4,2 7,11 0,5 -7,11 -4,2 -11,-3 -3,-3" fill="#f97316" />
                      <text x="0" y="24" fill="#ef4444" fontSize="12" fontWeight="extrabold" textAnchor="middle" className="tracking-wide">WILDFIRE RISK</text>
                    </g>
                  </g>
                )}

                {/* AIR QUALITY AQI HEATMAPS */}
                {activeLayers.airQuality && (
                  <g id="air-quality-layer" opacity="0.45" pointerEvents="none">
                    <circle cx="200" cy="350" r="95" fill="url(#aqi-unhealthy-grad)" />
                    <text x="200" y="320" fill="#ef4444" fontSize="9.5" fontWeight="extrabold" textAnchor="middle">AQI 154 (Unhealthy)</text>
                    <circle cx="600" cy="150" r="85" fill="url(#aqi-good-grad)" />
                    <text x="600" y="130" fill="#4ade80" fontSize="9.5" fontWeight="extrabold" textAnchor="middle">AQI 32 (Excellent)</text>
                  </g>
                )}

                {/* WATER PIPELINE GRID */}
                {activeLayers.waterGrid && (
                  <g id="water-grid-layer" opacity="0.45">
                    {/* Blue flowing tubes */}
                    <path d="M 0,120 L 400,120 Q 520,120 520,250 L 520,500" fill="none" stroke="#0ea5e9" strokeWidth="4" strokeDasharray="15 5" className="animate-[dash_30s_linear_infinite]" />
                    <path d="M 120,0 L 120,500" fill="none" stroke="#0ea5e9" strokeWidth="4" />
                    <path d="M 400,250 L 800,450" fill="none" stroke="#0ea5e9" strokeWidth="3" />
                  </g>
                )}

                {/* ELECTRICAL POWER LINES */}
                {activeLayers.powerLines && (
                  <g id="power-lines-layer" opacity="0.45">
                    <path d="M 150,50 L 400,100 L 650,50" fill="none" stroke="#eab308" strokeWidth="3.5" />
                    <path d="M 150,450 L 400,380 L 650,450" fill="none" stroke="#eab308" strokeWidth="3.5" />
                    <circle cx="400" cy="100" r="6" fill="#eab308" />
                    <circle cx="400" cy="380" r="6" fill="#eab308" />
                  </g>
                )}

                {/* ACTIVE ROUTE PATH DISPLAY */}
                {activeRoutePath && (
                  <path
                    d={activeRoutePath}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="6"
                    strokeLinecap="round"
                    className="animate-pulse shadow-glow"
                    opacity="0.85"
                  />
                )}

                {/* 3D BUILDING GIS BLOCKS LAYER */}
                {activeLayers.buildings3D && (
                  <g id="buildings-3d-layer">
                    {buildingsList.map((b, i) => {
                      // Front Face
                      const frontPath = `M ${b.x} ${b.y} L ${b.x + b.w} ${b.y} L ${b.x + b.w} ${b.y - b.h} L ${b.x} ${b.y - b.h} Z`;
                      // Right Side shaded
                      const sidePath = `M ${b.x + b.w} ${b.y} L ${b.x + b.w + b.d} ${b.y - b.d} L ${b.x + b.w + b.d} ${b.y - b.h - b.d} L ${b.x + b.w} ${b.y - b.h} Z`;
                      // Top Face
                      const topPath = `M ${b.x} ${b.y - b.h} L ${b.x + b.w} ${b.y - b.h} L ${b.x + b.w + b.d} ${b.y - b.h - b.d} L ${b.x + b.d} ${b.y - b.h - b.d} Z`;

                      return (
                        <g key={i} className="transition-all duration-300 group/building">
                          {/* Drop Shadow underneath building */}
                          <ellipse
                            cx={b.x + b.w / 2 + b.d / 2}
                            cy={b.y + b.d / 4}
                            rx={b.w / 2 + b.d / 2}
                            ry={b.w / 4}
                            fill="#020617"
                            opacity="0.3"
                            filter="blur(3px)"
                          />
                          {/* Front face with vertical gradients / lighting */}
                          <path d={frontPath} fill={b.color} opacity="0.85" className="stroke-slate-950 stroke-[0.5px]" />
                          {/* Shaded right face */}
                          <path d={sidePath} fill={b.color} opacity="0.65" className="stroke-slate-950 stroke-[0.5px]" />
                          {/* Shaded top face */}
                          <path d={topPath} fill={b.color} opacity="0.95" className="stroke-slate-950 stroke-[0.5px]" />

                          {/* Render visual window stripes on skyscraper buildings */}
                          {b.hasWindows && (
                            <g opacity="0.5" className="pointer-events-none">
                              <line x1={b.x + b.w * 0.25} y1={b.y - b.h * 0.8} x2={b.x + b.w * 0.25} y2={b.y - b.h * 0.2} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="2 3" />
                              <line x1={b.x + b.w * 0.5} y1={b.y - b.h * 0.8} x2={b.x + b.w * 0.5} y2={b.y - b.h * 0.2} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="2 3" />
                              <line x1={b.x + b.w * 0.75} y1={b.y - b.h * 0.8} x2={b.x + b.w * 0.75} y2={b.y - b.h * 0.2} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="2 3" />
                            </g>
                          )}

                          {/* Hover tag overlay containing building name */}
                          <g className="opacity-0 group-hover/building:opacity-100 transition-opacity pointer-events-none duration-200">
                            <rect
                              x={b.x - 10}
                              y={b.y - b.h - 30}
                              width={b.w + b.d + 20}
                              height={18}
                              rx={4}
                              fill="#0f172a"
                              stroke="#334155"
                              strokeWidth="0.5"
                            />
                            <text
                              x={b.x + (b.w + b.d)/2}
                              y={b.y - b.h - 18}
                              fill="#38bdf8"
                              fontSize="8"
                              fontWeight="bold"
                              textAnchor="middle"
                            >
                              {b.name}
                            </text>
                          </g>
                        </g>
                      );
                    })}
                  </g>
                )}

                {/* ISSUE MARKERS (STRICT 3D MARKER ENFORCEMENT) */}
                <g id="issue-markers-group">
                  {filteredIssues.map((issue) => {
                    const color = getMarkerColor(issue.upvotes, issue.emergency);
                    const x = issue.latitude * 8; // scale virtual coords (0-100) to SVG size
                    const y = issue.longitude * 5;

                    return (
                      <Google3DMarker
                        key={issue.id}
                        x={x}
                        y={y}
                        color={color}
                        isEmergency={issue.emergency}
                        severity={issue.severity}
                        category={issue.category}
                        onClick={() => setSelectedIssue(issue)}
                      />
                    );
                  })}
                </g>
              </svg>

              {/* Watermark Logo */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2 select-none z-10 bg-slate-900/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800/80 shadow-lg">
                <div className="flex items-center gap-1 font-black tracking-tight text-xs">
                  <span className="text-cyan-400">F</span>
                  <span className="text-rose-500 font-extrabold">2</span>
                  <span className="text-amber-300">S</span>
                  <span className="text-slate-400 font-bold tracking-widest text-[9px] uppercase ml-1.5">Civic Map</span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              </div>

              {/* FLOATING MINIMALIST GOOGLE MAPS STYLE LAYERS PANEL */}
              <div className="absolute top-4 right-4 z-20 flex flex-col items-end gap-2">
                <button
                  onClick={() => setShowLayersPanel(!showLayersPanel)}
                  className="w-10 h-10 rounded-xl bg-slate-950/90 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-white flex items-center justify-center shadow-lg backdrop-blur-md transition-all duration-200"
                  title="Map Style Options"
                >
                  <Layers className="w-5 h-5" />
                </button>

                {showLayersPanel && (
                  <div className="w-64 rounded-2xl bg-slate-950/95 border border-slate-800 p-4 shadow-2xl backdrop-blur-md text-slate-200 flex flex-col gap-4 animate-[fadeIn_0.2s_ease-out]">
                    {/* Map Type Selection */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Map Type</span>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => setMapType("default")}
                          className={`flex flex-col items-center gap-1.5 p-1.5 rounded-lg border transition-all ${
                            mapType === "default"
                              ? "bg-slate-900 border-cyan-500 text-white"
                              : "bg-slate-950/50 border-slate-800/60 text-slate-400 hover:bg-slate-900/40"
                          }`}
                        >
                          <div className="w-full h-8 rounded bg-slate-950 border border-slate-800 flex items-center justify-center font-mono text-[9px] font-semibold text-slate-500">
                            Dark
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider">Default</span>
                        </button>

                        <button
                          onClick={() => setMapType("satellite")}
                          className={`flex flex-col items-center gap-1.5 p-1.5 rounded-lg border transition-all ${
                            mapType === "satellite"
                              ? "bg-slate-900 border-cyan-500 text-white"
                              : "bg-slate-950/50 border-slate-800/60 text-slate-400 hover:bg-slate-900/40"
                          }`}
                        >
                          <div className="w-full h-8 rounded bg-slate-950 border border-slate-800 relative overflow-hidden flex items-center justify-center">
                            <div className="absolute inset-0 bg-[radial-gradient(#0891b2_1px,transparent_1px)] [background-size:6px_6px] opacity-40" />
                            <span className="font-mono text-[9px] font-semibold text-cyan-500">Space</span>
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider">Satellite</span>
                        </button>

                        <button
                          onClick={() => setMapType("terrain")}
                          className={`flex flex-col items-center gap-1.5 p-1.5 rounded-lg border transition-all ${
                            mapType === "terrain"
                              ? "bg-slate-900 border-cyan-500 text-white"
                              : "bg-slate-950/50 border-slate-800/60 text-slate-400 hover:bg-slate-900/40"
                          }`}
                        >
                          <div className="w-full h-8 rounded bg-slate-950 border border-slate-800 flex flex-col gap-0.5 items-center justify-center opacity-70">
                            <div className="w-6 h-[1px] bg-slate-700" />
                            <div className="w-8 h-[1px] bg-slate-700" />
                            <div className="w-4 h-[1px] bg-slate-700" />
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-wider">Terrain</span>
                        </button>
                      </div>
                    </div>

                    {/* Map Details Toggles */}
                    <div className="space-y-1.5 border-t border-slate-800 pt-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Map Details</span>
                      <div className="grid grid-cols-1 gap-1">
                        {/* Public Transport */}
                        <label className="flex items-center justify-between p-1 rounded hover:bg-slate-900/50 cursor-pointer text-[10.5px] font-bold text-slate-300">
                          <span className="flex items-center gap-2">
                            <Train className="w-3.5 h-3.5 text-purple-400" />
                            Public transport
                          </span>
                          <input
                            type="checkbox"
                            checked={activeLayers.publicTransport}
                            onChange={() => setActiveLayers(prev => ({ ...prev, publicTransport: !prev.publicTransport }))}
                            className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0 w-3.5 h-3.5"
                          />
                        </label>

                        {/* Traffic */}
                        <label className="flex items-center justify-between p-1 rounded hover:bg-slate-900/50 cursor-pointer text-[10.5px] font-bold text-slate-300">
                          <span className="flex items-center gap-2">
                            <Navigation className="w-3.5 h-3.5 text-rose-400 rotate-45" />
                            Traffic
                          </span>
                          <input
                            type="checkbox"
                            checked={activeLayers.traffic}
                            onChange={() => setActiveLayers(prev => ({ ...prev, traffic: !prev.traffic }))}
                            className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0 w-3.5 h-3.5"
                          />
                        </label>

                        {/* Bicycling */}
                        <label className="flex items-center justify-between p-1 rounded hover:bg-slate-900/50 cursor-pointer text-[10.5px] font-bold text-slate-300">
                          <span className="flex items-center gap-2">
                            <Bike className="w-3.5 h-3.5 text-emerald-400" />
                            Bicycling
                          </span>
                          <input
                            type="checkbox"
                            checked={activeLayers.bicycling}
                            onChange={() => setActiveLayers(prev => ({ ...prev, bicycling: !prev.bicycling }))}
                            className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0 w-3.5 h-3.5"
                          />
                        </label>

                        {/* 3D Buildings */}
                        <label className="flex items-center justify-between p-1 rounded hover:bg-slate-900/50 cursor-pointer text-[10.5px] font-bold text-slate-300">
                          <span className="flex items-center gap-2">
                            <Building2 className="w-3.5 h-3.5 text-sky-400" />
                            3D Buildings
                          </span>
                          <input
                            type="checkbox"
                            checked={activeLayers.buildings3D}
                            onChange={() => setActiveLayers(prev => ({ ...prev, buildings3D: !prev.buildings3D }))}
                            className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0 w-3.5 h-3.5"
                          />
                        </label>

                        {/* Street View */}
                        <label className="flex items-center justify-between p-1 rounded hover:bg-slate-900/50 cursor-pointer text-[10.5px] font-bold text-slate-300">
                          <span className="flex items-center gap-2">
                            <Eye className="w-3.5 h-3.5 text-cyan-400" />
                            Street View coverage
                          </span>
                          <input
                            type="checkbox"
                            checked={activeLayers.streetView}
                            onChange={() => setActiveLayers(prev => ({ ...prev, streetView: !prev.streetView }))}
                            className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0 w-3.5 h-3.5"
                          />
                        </label>

                        {/* Wildfires */}
                        <label className="flex items-center justify-between p-1 rounded hover:bg-slate-900/50 cursor-pointer text-[10.5px] font-bold text-slate-300">
                          <span className="flex items-center gap-2">
                            <Flame className="w-3.5 h-3.5 text-orange-400" />
                            Wildfires
                          </span>
                          <input
                            type="checkbox"
                            checked={activeLayers.wildfires}
                            onChange={() => setActiveLayers(prev => ({ ...prev, wildfires: !prev.wildfires }))}
                            className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0 w-3.5 h-3.5"
                          />
                        </label>

                        {/* Air Quality */}
                        <label className="flex items-center justify-between p-1 rounded hover:bg-slate-900/50 cursor-pointer text-[10.5px] font-bold text-slate-300">
                          <span className="flex items-center gap-2">
                            <Wind className="w-3.5 h-3.5 text-teal-400" />
                            Air Quality index
                          </span>
                          <input
                            type="checkbox"
                            checked={activeLayers.airQuality}
                            onChange={() => setActiveLayers(prev => ({ ...prev, airQuality: !prev.airQuality }))}
                            className="rounded border-slate-800 bg-slate-950 text-cyan-500 focus:ring-0 w-3.5 h-3.5"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* GOOGLE MAPS STYLE (JSON) EDITOR PANEL */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowStyleConsole(!showStyleConsole)}>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-slate-200 uppercase tracking-widest">
                  Google Maps Styling Console (JSON Config)
                </span>
              </div>
              <span className="text-[10px] text-slate-400 bg-slate-950 border border-slate-800 px-2.5 py-0.5 rounded font-bold uppercase tracking-wider">
                {showStyleConsole ? "Hide Style Editor" : "Edit Style JSON"}
              </span>
            </div>

            {showStyleConsole && (
              <div className="space-y-3 animate-[fadeIn_0.25s_ease-out]">
                <p className="text-slate-400 text-xs leading-relaxed">
                  Apply real-time adjustments using custom Google Maps JSON parameters. The desaturated high-contrast configuration highlights critical 3D fault markers.
                </p>
                <div className="relative">
                  <textarea
                    value={styleJson}
                    onChange={(e) => setStyleJson(e.target.value)}
                    rows={8}
                    className="w-full font-mono text-[10px] bg-slate-950 text-emerald-400 rounded-xl p-3 border border-slate-800 focus:outline-none focus:ring-1 focus:ring-cyan-500 leading-normal"
                    placeholder="Enter Google Maps Styler JSON Array..."
                  />
                  {styleError ? (
                    <div className="absolute bottom-2 right-2 text-[10px] font-bold text-rose-500 bg-rose-950/85 border border-rose-900/60 px-2 py-0.5 rounded backdrop-blur-sm">
                      ⚠️ JSON Parse Error
                    </div>
                  ) : (
                    <div className="absolute bottom-2 right-2 text-[10px] font-bold text-emerald-400 bg-emerald-950/85 border border-emerald-900/60 px-2 py-0.5 rounded backdrop-blur-sm">
                      ✓ Live Sync Active
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span>Target properties: featureType ("all" | "road" | "water" | "poi")</span>
                  <button
                    onClick={() => setStyleJson(defaultStyleJson)}
                    className="hover:text-cyan-400 underline cursor-pointer"
                  >
                    Reset to Default Theme Style
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Layer and Legend controls */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Grid Overlays</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveLayers(prev => ({ ...prev, roads: !prev.roads }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    activeLayers.roads ? "bg-slate-100 text-slate-800 border-slate-300" : "bg-white text-slate-400 border-slate-200"
                  }`}
                >
                  🛣 Road Networks
                </button>
                <button
                  onClick={() => setActiveLayers(prev => ({ ...prev, waterGrid: !prev.waterGrid }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    activeLayers.waterGrid ? "bg-sky-50 text-sky-800 border-sky-200" : "bg-white text-slate-400 border-slate-200"
                  }`}
                >
                  💧 Water Pipelines
                </button>
                <button
                  onClick={() => setActiveLayers(prev => ({ ...prev, powerLines: !prev.powerLines }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    activeLayers.powerLines ? "bg-amber-50 text-amber-800 border-amber-200" : "bg-white text-slate-400 border-slate-200"
                  }`}
                >
                  ⚡ Power Cabling
                </button>
                <button
                  onClick={() => setActiveLayers(prev => ({ ...prev, buildings3D: !prev.buildings3D }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    activeLayers.buildings3D ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-white text-slate-400 border-slate-200"
                  }`}
                >
                  🏢 3D Buildings (GIS)
                </button>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-2 text-xs">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Severity Legend (Size & Pulsing)</span>
              <div className="flex flex-wrap gap-x-4 gap-y-2 items-center text-slate-600 font-medium pt-1">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500" /> Minor</span>
                <span className="flex items-center gap-1.5"><span className="w-3.5 h-3.5 rounded-full bg-orange-500" /> Moderate</span>
                <span className="flex items-center gap-1.5"><span className="w-4.5 h-4.5 rounded-full bg-red-500" /> High</span>
                <span className="flex items-center gap-1.5"><span className="w-5.5 h-5.5 rounded-full bg-red-700 animate-pulse" /> Critical / Alert</span>
              </div>
            </div>
          </div>

          {/* ROUTE SAFETY PLANNER WIDGET */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Navigation className="w-5 h-5 text-emerald-600" />
                AI Safe-Routing Assistant
              </h2>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Agent 10 (Route Agent)
              </span>
            </div>

            <form onSubmit={handleCalculateRoute} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Departing Point</label>
                <select
                  value={routeStart}
                  onChange={(e) => setRouteStart(e.target.value)}
                  className="w-full text-xs font-medium border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">-- Choose Start --</option>
                  {routeLocations.map((l) => (
                    <option key={l.name} value={l.name}>{l.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Destination Area</label>
                <select
                  value={routeDest}
                  onChange={(e) => setRouteDest(e.target.value)}
                  className="w-full text-xs font-medium border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="">-- Choose Destination --</option>
                  {routeLocations.filter((l) => l.name !== routeStart).map((l) => (
                    <option key={l.name} value={l.name}>{l.name}</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={isCalculatingRoute || !routeStart || !routeDest}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-3 rounded-xl transition duration-150 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
              >
                {isCalculatingRoute ? "Analyzing Hazards..." : "Check Safety Advisory"}
              </button>
            </form>

            {/* Advisory response block */}
            {routeAdvisory && (
              <div className={`p-4 rounded-2xl border ${
                routeAdvisory.safe
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                  : "bg-red-50 border-red-200 text-red-900"
              } space-y-3`}>
                <div className="flex items-center gap-2 font-bold text-sm">
                  {routeAdvisory.safe ? (
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  )}
                  {routeAdvisory.safe ? "Route Clear: Safe Journey" : "HAZARD DETECTED ALONG ROUTE"}
                </div>

                <p className="text-xs font-medium leading-relaxed">
                  {routeAdvisory.aiReport}
                </p>

                {routeAdvisory.hazardsFound.length > 0 && (
                  <div className="pt-2 border-t border-red-100 space-y-1">
                    <span className="text-[10px] font-bold text-red-700 uppercase tracking-wider block">Blocked Segment:</span>
                    {routeAdvisory.hazardsFound.map((hz, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5 text-xs text-red-800 font-semibold bg-red-100 px-2 py-0.5 rounded">
                        ⚠️ {hz.title} ({hz.severity})
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* CLICKED MARKER SIDE PANEL DETAILS */}
        <div className="lg:col-span-4">
          {selectedIssue ? (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl space-y-6 sticky top-8">
              {/* Header */}
              <div className="flex justify-between items-start gap-2">
                <div className="space-y-1">
                  <span className="inline-block text-[10px] font-bold bg-slate-100 text-slate-800 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {selectedIssue.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">{selectedIssue.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedIssue(null)}
                  className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                >
                  <span className="text-sm font-bold">✕</span>
                </button>
              </div>

              {/* Image */}
              <div className="h-40 rounded-xl bg-slate-50 border overflow-hidden relative">
                {selectedIssue.imageUrl.startsWith("http") ? (
                  <img
                    src={selectedIssue.imageUrl}
                    alt="Civic hazard evidence"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-emerald-50 text-emerald-700 font-mono text-xs">
                    [Image Base64 Encoded]
                  </div>
                )}
                {/* Floating Severity tag */}
                <span className={`absolute top-2.5 right-2.5 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                  selectedIssue.severity === "Critical"
                    ? "bg-red-600 text-white animate-pulse"
                    : selectedIssue.severity === "High"
                    ? "bg-orange-500 text-white"
                    : selectedIssue.severity === "Moderate"
                    ? "bg-yellow-500 text-slate-900"
                    : "bg-sky-500 text-white"
                }`}>
                  {selectedIssue.severity}
                </span>
              </div>

              {/* Status workflow */}
              <div className="flex justify-between items-center bg-slate-50 rounded-xl px-4 py-3 border border-slate-100 text-xs">
                <span className="text-slate-500 font-semibold">Workflow Status:</span>
                <span className="font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-100">
                  {selectedIssue.status}
                </span>
              </div>

              {/* AI summary block */}
              <div className="bg-emerald-50/70 rounded-2xl p-4 border border-emerald-100/60 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                  <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> AI Summary & Suggested Action</span>
                  <span>Confidence: {selectedIssue.confidence}%</span>
                </div>
                <p className="text-xs text-slate-700 font-medium leading-relaxed">
                  {selectedIssue.aiSummary}
                </p>
                <div className="text-[10px] text-emerald-800 pt-1 border-t border-emerald-100">
                  <span className="font-bold">Suggested Team Action: </span>
                  {selectedIssue.suggestedAction}
                </div>
              </div>

              {/* Metadata rows */}
              <div className="space-y-2 text-xs font-medium text-slate-600">
                <div className="flex justify-between border-b pb-1">
                  <span>Department:</span>
                  <span className="font-semibold text-slate-900">{selectedIssue.department}</span>
                </div>
                <div className="flex justify-between border-b pb-1">
                  <span>Landmark:</span>
                  <span className="font-semibold text-slate-900 text-right max-w-[200px] truncate">{selectedIssue.landmark}</span>
                </div>
                <div className="flex justify-between border-b pb-1">
                  <span>Reported Date:</span>
                  <span className="font-semibold text-slate-900">{new Date(selectedIssue.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Upvote and verify controls */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onUpvote(selectedIssue.id)}
                  className={`flex items-center justify-center gap-2 py-2 px-3 rounded-xl border text-xs font-bold transition-colors ${
                    selectedIssue.votedUsers?.includes(userId)
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  {selectedIssue.votedUsers?.includes(userId) ? "Joined Report" : "Upvote / Join"} ({selectedIssue.upvotes})
                </button>

                <div className="relative group/verify">
                  <button className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition border border-transparent">
                    ✅ Community Verify
                  </button>
                  {/* Dropdown verify list */}
                  <div className="absolute right-0 bottom-full mb-1 hidden group-hover/verify:block bg-white border rounded-xl shadow-xl p-1 z-30 w-36 space-y-0.5">
                    <button
                      onClick={() => onVerify(selectedIssue.id, "Exists")}
                      className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-slate-50 text-slate-700 font-semibold rounded"
                    >
                      Exists & Active
                    </button>
                    <button
                      onClick={() => onVerify(selectedIssue.id, "Resolved")}
                      className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-slate-50 text-emerald-700 font-semibold rounded"
                    >
                      Fixed / Resolved
                    </button>
                    <button
                      onClick={() => onVerify(selectedIssue.id, "Fake")}
                      className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-slate-50 text-red-600 font-semibold rounded"
                    >
                      Fake Report
                    </button>
                  </div>
                </div>
              </div>

              {/* Timeline tracking */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Case History Timeline</span>
                <div className="relative border-l border-slate-200 ml-2.5 pl-4 space-y-3 py-1">
                  {selectedIssue.timeline?.map((ev, i) => (
                    <div key={i} className="relative text-xs">
                      {/* circle */}
                      <span className="absolute -left-[21.5px] top-1 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                      <div className="font-bold text-slate-800">{ev.status}</div>
                      <div className="text-[10px] text-slate-400">By {ev.updatedBy} • {new Date(ev.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                      {ev.note && <p className="text-[10px] text-slate-500 italic mt-0.5">"{ev.note}"</p>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Comments Section */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Operator Log Comments</span>
                <div className="max-h-32 overflow-y-auto space-y-2 pr-1">
                  {selectedIssue.comments?.map((cm) => (
                    <div key={cm.id} className="bg-slate-50 rounded-xl p-2.5 text-xs border border-slate-100">
                      <div className="flex justify-between items-center text-[10px] font-bold text-slate-500 mb-0.5">
                        <span>{cm.author} ({cm.role})</span>
                        <span>{new Date(cm.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                      </div>
                      <p className="text-slate-600 font-medium">{cm.text}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-1.5">
                  <input
                    type="text"
                    placeholder="Log comments or inspect logs..."
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    className="flex-grow border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-slate-50"
                  />
                  <button
                    onClick={() => {
                      if (!commentText) return;
                      onAddComment(selectedIssue.id, commentText);
                      setCommentText("");
                    }}
                    className="bg-slate-900 text-white px-2.5 rounded-lg text-xs font-semibold"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-3xl p-8 border-2 border-dashed border-slate-200 text-center space-y-4 sticky top-8 py-16">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Info className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900">Map Inspector</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto leading-normal">
                  Select any glowing coordinates node on the interactive city map to inspect real-time AI diagnoses, dispatch statuses, and team comments.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
