import React, { useState } from "react";
import { Plus, Camera, Mic, Volume2, MapPin, Sparkles, ShieldAlert, AlertTriangle, Bell, Clock, RefreshCw, Send, ThumbsUp, Layers } from "lucide-react";
import { CivicIssue } from "../types";

interface FinderDashboardProps {
  issues: CivicIssue[];
  userId: string;
  onReportIssue: (issueData: any) => Promise<void>;
  onUpvote: (id: string) => void;
  onExploreMap: () => void;
}

// Pre-seeded high quality mock incident images for quick citizen report templates
const presetHazards = [
  {
    name: "Pipeline Leak / Burst",
    category: "Water Supply",
    description: "Main gasket fracture leaking heavy gallons of drinkable water onto local roadway.",
    url: "https://images.unsplash.com/photo-1542013936693-8848e574047a?w=600&auto=format&fit=crop&q=60",
    mimeType: "image/jpeg"
  },
  {
    name: "Massive Road Pothole",
    category: "Road Infrastructure",
    description: "Deep roadway crater compromising motorcycle suspension and tire integrity.",
    url: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=600&auto=format&fit=crop&q=60",
    mimeType: "image/jpeg"
  },
  {
    name: "Live Transformer Sparking",
    category: "Power Grid",
    description: "Overheated distribution substation emitting active electrical arcs.",
    url: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&auto=format&fit=crop&q=60",
    mimeType: "image/jpeg"
  },
  {
    name: "Piled Commercial Garbage",
    category: "Sanitation Department",
    description: "Unauthorized accumulation of industrial plastic crates and bio-hazards near food stalls.",
    url: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=600&auto=format&fit=crop&q=60",
    mimeType: "image/jpeg"
  }
];

export default function FinderDashboard({
  issues,
  userId,
  onReportIssue,
  onUpvote,
  onExploreMap,
}: FinderDashboardProps) {
  // Form States
  const [description, setDescription] = useState("");
  const [landmark, setLandmark] = useState("");
  const [sectorCoords, setSectorCoords] = useState("Sector 1 Civic Center (X:50, Y:48)");
  const [selectedPreset, setSelectedPreset] = useState<typeof presetHazards[0] | null>(null);

  // Audio / Voice recording simulation state
  const [isRecording, setIsRecording] = useState(false);
  const [voiceRecorded, setVoiceRecorded] = useState(false);
  const [voiceText, setVoiceText] = useState("");

  // AI Telemetry Loading states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [analyzedResult, setAnalyzedResult] = useState<any>(null);

  // Filter citizen's own reports
  const myReports = issues.filter(
    (i) => i.timeline[0]?.updatedBy === "Citizen Reporter" || i.comments.some(c => c.author === "Parth Shinde")
  );

  // Simulation steps for AI Telemetry to show the user "Gemini Multi-Agent workflow"
  const loadingSteps = [
    "Agent 1 (Vision Agent) Analyzing pixel arrays...",
    "Agent 2 (Severity Agent) Calculating impact quotient...",
    "Agent 3 (Department Agent) Scanning city authority directories...",
    "Agent 4 (Emergency Agent) Performing critical safety threshold validation...",
    "Agent 6 (Summary Agent) Formulating incident summary paragraph...",
  ];

  const handleVoiceSimulate = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setVoiceRecorded(true);
      const text = "Spotted a major water main burst leaking high volume of wastewater near Sector 2 Main Exit. It's flooding the subway path.";
      setVoiceText(text);
      setDescription(text);
    }, 2500);
  };

  const handlePhotoSelect = (preset: typeof presetHazards[0]) => {
    setSelectedPreset(preset);
  };

  // Convert preset URL to Base64 to test real Gemini vision
  const fetchBase64FromUrl = async (url: string): Promise<string> => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          // Extract base64 segment from DataURL
          resolve(result.split(",")[1]);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.warn("Could not fetch preset base64, using default template text fallback.", e);
      return "";
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description && !selectedPreset) return;

    setIsAnalyzing(true);
    setAnalysisStep(0);

    // Sequence simulated loading ticks
    const interval = setInterval(() => {
      setAnalysisStep((prev) => {
        if (prev >= loadingSteps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1200);

    let imageBase64 = "";
    if (selectedPreset) {
      imageBase64 = await fetchBase64FromUrl(selectedPreset.url);
    }

    // Call actual server-side analysis
    try {
      const res = await fetch("/api/analyze-issue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description: description || selectedPreset?.description || "Civic complaint",
          imageBase64: imageBase64,
          mimeType: selectedPreset?.mimeType || "image/jpeg",
        }),
      });

      const aiData = await res.json();
      setAnalyzedResult(aiData);
    } catch (err) {
      console.error("AI Analysis endpoint failed", err);
    } finally {
      clearInterval(interval);
      setAnalysisStep(loadingSteps.length); // complete
    }
  };

  const handleConfirmReport = async () => {
    if (!analyzedResult) return;

    // Map selected coordinate sector
    let lat = 50;
    let lng = 48;
    if (sectorCoords.includes("Sector 2")) { lat = 22; lng = 28; }
    else if (sectorCoords.includes("Sector 4")) { lat = 24; lng = 76; }
    else if (sectorCoords.includes("Sector 3")) { lat = 78; lng = 68; }

    const reportPayload = {
      title: analyzedResult.title || "Reported Civic Hazard",
      description: description || selectedPreset?.description || "Civic hazard logged.",
      aiSummary: analyzedResult.aiSummary,
      category: analyzedResult.category,
      subcategory: analyzedResult.subcategory,
      severity: analyzedResult.severity,
      status: analyzedResult.emergency ? "Reported" : "Reported",
      latitude: lat,
      longitude: lng,
      landmark: landmark || "Verdant Central Lane",
      imageUrl: selectedPreset?.url || "https://images.unsplash.com/photo-1542013936693-8848e574047a?w=600",
      department: analyzedResult.department,
      confidence: analyzedResult.confidence || 95,
      risk: analyzedResult.risk,
      emergency: analyzedResult.emergency,
      suggestedAction: analyzedResult.suggestedAction,
      estimatedCost: analyzedResult.estimatedCost || 300,
      estimatedTime: analyzedResult.estimatedTime || "12 Hours",
    };

    await onReportIssue(reportPayload);

    // Reset states
    setIsAnalyzing(false);
    setAnalyzedResult(null);
    setDescription("");
    setLandmark("");
    setSelectedPreset(null);
    setVoiceRecorded(false);
    setVoiceText("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8" id="finder-dashboard">
      {/* Citizen Welcome Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        {/* Glow circle background */}
        <div className="absolute top-0 right-0 translate-x-20 -translate-y-20 w-80 h-80 bg-emerald-500 rounded-full blur-3xl opacity-20 pointer-events-none" />

        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            Citizen Hero Portal
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Hello, Parth Ramesh Shinde</h1>
          <p className="text-slate-400 text-sm max-w-xl font-normal">
            Your active feedback makes Verdant City cleaner and safer. Report street faults, leaks, or blackouts and watch our multi-agent network route the repair instantly.
          </p>
        </div>

        <button
          onClick={onExploreMap}
          className="bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs px-5 py-3 rounded-xl shadow-sm transition active:scale-95 flex items-center gap-2 relative z-10 shrink-0"
        >
          <Layers className="w-4 h-4 text-emerald-600" />
          Browse Neighborhood Map
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LOG NEW COMPLAINT FORM */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Plus className="w-5.5 h-5.5 text-emerald-600" />
              File AI-Analyzed Report
            </h2>
            <span className="text-[10px] font-mono text-slate-400">GPS ENABLED COMPLAINT CORE</span>
          </div>

          <form onSubmit={handleSubmitReport} className="space-y-6">
            {/* Step 1: Photos & Media templates */}
            <div className="space-y-3">
              <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-slate-600" />
                Step 1: Evidence Template or Upload (Select one)
              </label>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {presetHazards.map((hz) => (
                  <button
                    key={hz.name}
                    type="button"
                    onClick={() => handlePhotoSelect(hz)}
                    className={`h-28 rounded-xl border text-left p-2 overflow-hidden flex flex-col justify-between transition-all relative ${
                      selectedPreset?.name === hz.name
                        ? "border-emerald-600 bg-emerald-50/40 ring-2 ring-emerald-500/20"
                        : "border-slate-200 bg-slate-50 hover:bg-slate-100/70"
                    }`}
                  >
                    {/* Background preset preview */}
                    <img
                      src={hz.url}
                      alt={hz.name}
                      className="absolute inset-0 w-full h-full object-cover opacity-25"
                      referrerPolicy="no-referrer"
                    />
                    <span className="inline-block text-[8px] font-bold bg-slate-900/10 text-slate-800 px-1 py-0.5 rounded uppercase max-w-fit z-10">
                      {hz.category.replace(" Department", "")}
                    </span>
                    <span className="text-[10px] font-extrabold text-slate-900 leading-tight z-10">
                      {hz.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Description & Audio */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Mic className="w-4 h-4 text-slate-600" />
                  Step 2: Voice or Written Description (Optional)
                </label>

                {/* Voice button simulator */}
                <button
                  type="button"
                  onClick={handleVoiceSimulate}
                  disabled={isRecording}
                  className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full transition ${
                    isRecording
                      ? "bg-red-500 text-white animate-pulse"
                      : voiceRecorded
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-600"
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {isRecording ? "Recording..." : voiceRecorded ? "Voice Transcribed ✓" : "Simulate Voice Note"}
                </button>
              </div>

              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write specific details about the issue. E.g., 'A pipeline is spraying high-pressure water onto the road, creating deep puddles...'"
                className="w-full border border-slate-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-slate-50 text-slate-800 placeholder-slate-400"
              />

              {voiceText && (
                <p className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                  🎙 Transcribed Audio: "{voiceText}"
                </p>
              )}
            </div>

            {/* Step 3: Map sector & landmark coordinates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-slate-600" />
                  Step 3: Approximate Coordinates
                </label>
                <select
                  value={sectorCoords}
                  onChange={(e) => setSectorCoords(e.target.value)}
                  className="w-full text-xs font-semibold border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option>Sector 1 Civic Center (X:50, Y:48)</option>
                  <option>Sector 2 Business District (X:22, Y:28)</option>
                  <option>Sector 3 Waterfront (X:78, Y:68)</option>
                  <option>Sector 4 Heavy Industrial (X:24, Y:76)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2">
                  Nearby Landmark / Spot Name
                </label>
                <input
                  type="text"
                  placeholder="E.g., Near Golden Gate Crossing"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="w-full text-xs font-semibold border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Submit Analysis Trigger */}
            <button
              type="submit"
              disabled={isAnalyzing || (!description && !selectedPreset)}
              className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3.5 rounded-xl transition duration-150 active:scale-98 disabled:bg-slate-100 disabled:text-slate-400"
            >
              <Sparkles className="w-4.5 h-4.5 text-emerald-400" />
              Analyze Incident via Gemini Vision Multi-Agents
            </button>
          </form>

          {/* AI DIAGNOSIS INTERMEDIATE SCREEN */}
          {isAnalyzing && (
            <div className="mt-8 border-t border-slate-100 pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <RefreshCw className="w-4.5 h-4.5 text-emerald-600 animate-spin" />
                  Gemini Civic Diagnostic Process
                </h3>
                <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded font-bold">
                  {analysisStep === loadingSteps.length ? "Analysis Completed" : `Step ${analysisStep + 1} of 5`}
                </span>
              </div>

              {/* Progress Bar steps */}
              <div className="space-y-1.5">
                {loadingSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`text-xs font-medium flex items-center gap-2.5 py-1 px-3 rounded-lg transition-colors duration-200 ${
                      analysisStep > idx
                        ? "bg-emerald-50 text-emerald-800"
                        : analysisStep === idx
                        ? "bg-slate-100 text-slate-800 animate-pulse"
                        : "text-slate-300"
                    }`}
                  >
                    <span className="text-sm">
                      {analysisStep > idx ? "✓" : analysisStep === idx ? "⚡" : "○"}
                    </span>
                    {step}
                  </div>
                ))}
              </div>

              {/* Real Gemini Analysis Result Display */}
              {analyzedResult && (
                <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
                  <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block">AI Diagnosis Completed</span>
                      <h4 className="text-base font-extrabold text-slate-100 mt-1">{analyzedResult.title}</h4>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded uppercase ${
                      analyzedResult.severity === "Critical" ? "bg-red-600 animate-bounce" : "bg-emerald-600"
                    }`}>
                      {analyzedResult.severity}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-slate-400 font-medium">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-bold">Category</span>
                      <span className="text-slate-100">{analyzedResult.category}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-bold">Department</span>
                      <span className="text-slate-100">{analyzedResult.department}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-bold">Confidence</span>
                      <span className="text-emerald-400">{analyzedResult.confidence}%</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase block font-bold">Est Cost / Time</span>
                      <span className="text-slate-100">${analyzedResult.estimatedCost} / {analyzedResult.estimatedTime}</span>
                    </div>
                  </div>

                  {/* AI Generated summary paragraph */}
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                    <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider block">Generated Emergency summary</span>
                    <p className="text-xs text-slate-300 leading-relaxed font-medium italic">
                      "{analyzedResult.aiSummary}"
                    </p>
                  </div>

                  {/* CRITICAL ALARMS POPUP TRIGGER IF DETECTED */}
                  {analyzedResult.emergency && (
                    <div className="bg-red-950/80 border border-red-500 rounded-xl p-3.5 text-xs text-red-200 flex items-start gap-3 animate-pulse">
                      <ShieldAlert className="w-6 h-6 text-red-500 shrink-0" />
                      <div>
                        <span className="font-extrabold text-red-400 block uppercase tracking-wider">CRITICAL EMERGENCY DETECTED</span>
                        Water leak, active discharge, fire, or crash threshold exceeded. Calling specialized response units, and auto-dispatching priority grid lockout.
                      </div>
                    </div>
                  )}

                  {/* Form confirmation CTA */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleConfirmReport}
                      className="flex-grow bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 rounded-lg transition"
                    >
                      Verify AI Audit & Publish Report
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAnalyzedResult(null);
                        setIsAnalyzing(false);
                      }}
                      className="border border-slate-700 text-slate-300 hover:bg-slate-800 px-4 py-2.5 rounded-lg text-xs font-semibold"
                    >
                      Discard
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* MY HISTORIC REPORTS & EMERGENCY PANEL */}
        <div className="lg:col-span-4 space-y-6">
          {/* Notifications and emergency numbers */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Bell className="w-4.5 h-4.5 text-amber-500" />
              Broadband Civic Notifications
            </h3>

            <div className="space-y-3">
              <div className="p-3 bg-red-50 rounded-xl border border-red-100 text-xs text-red-900 font-medium space-y-1">
                <span className="font-bold flex items-center gap-1 text-red-700 uppercase tracking-wide text-[10px]">🚨 Sector 1 Power Warning</span>
                An active exposed wire sparks reported at Central Market. Local grid Sector A zone shutdown scheduled for next 1 hr.
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 text-xs text-amber-900 font-medium space-y-1">
                <span className="font-bold flex items-center gap-1 text-amber-700 uppercase tracking-wide text-[10px]">⚠️ Pipeline Lockout Grid</span>
                Main line water supply segment 2A turned off near Golden Gate Crossing for leakage repair.
              </div>
            </div>
          </div>

          {/* Quick Contact Box */}
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200/60 space-y-3.5">
            <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Quick Emergency Contacts</h4>
            <div className="space-y-2 text-xs font-semibold text-slate-800">
              <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200/40">
                <span>⚡ Electric Emergency Station</span>
                <span className="text-emerald-700 font-mono">1800-POWER-9</span>
              </div>
              <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200/40">
                <span>💧 Water leak Hotline</span>
                <span className="text-emerald-700 font-mono">1800-WATER-3</span>
              </div>
              <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200/40">
                <span>🚒 Municipal Fire Station</span>
                <span className="text-emerald-700 font-mono">101</span>
              </div>
            </div>
          </div>

          {/* My published complaints */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Clock className="w-4.5 h-4.5 text-slate-600" />
              My Lodged Reports ({myReports.length})
            </h3>

            {myReports.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No reports filed yet in this session.</p>
            ) : (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {myReports.map((rp) => (
                  <div key={rp.id} className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-xs font-bold text-slate-800 line-clamp-1">{rp.title}</span>
                      <span className="text-[9px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-100 px-1.5 py-0.5 rounded shrink-0">
                        {rp.status}
                      </span>
                    </div>

                    <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed">
                      {rp.aiSummary}
                    </p>

                    <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono pt-1.5 border-t border-slate-200/60">
                      <span>{new Date(rp.createdAt).toLocaleDateString()}</span>
                      <button
                        onClick={() => onUpvote(rp.id)}
                        className="flex items-center gap-1 font-bold text-slate-600 hover:text-slate-800 transition"
                      >
                        <ThumbsUp className="w-3 h-3 text-slate-400" />
                        Votes: {rp.upvotes}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
