import React, { useState } from "react";
import { CheckSquare, AlertTriangle, Play, CheckCircle, FileText, Settings, ShieldAlert, Sparkles, User, Clock, ThumbsUp, MapPin, DollarSign, Hammer, Info } from "lucide-react";
import { CivicIssue, IssueStatus, DepartmentType } from "../types";

interface AuthorityDashboardProps {
  issues: CivicIssue[];
  onUpdateStatus: (id: string, status: IssueStatus, updatedBy: string, note?: string) => Promise<void>;
  onAddComment: (id: string, text: string) => void;
}

const departmentsList: { name: DepartmentType; label: string; icon: string; color: string }[] = [
  { name: "Road Department", label: "🛣 Road & Pavements", icon: "🛣", color: "border-l-yellow-500 bg-yellow-50/20 text-yellow-800" },
  { name: "Water Department", label: "💧 Water & Hydraulics", icon: "💧", color: "border-l-sky-500 bg-sky-50/20 text-sky-800" },
  { name: "Electricity Board", label: "⚡ Power & Grids", icon: "⚡", color: "border-l-amber-500 bg-amber-50/20 text-amber-800" },
  { name: "Fire Department", label: "🚨 Fire & Emergencies", icon: "🚨", color: "border-l-red-500 bg-red-50/20 text-red-800" },
  { name: "Sanitation Department", label: "🗑 Waste & Sanitation", icon: "🗑", color: "border-l-emerald-500 bg-emerald-50/20 text-emerald-800" },
];

export default function AuthorityDashboard({
  issues,
  onUpdateStatus,
  onAddComment,
}: AuthorityDashboardProps) {
  const [selectedDept, setSelectedDept] = useState<DepartmentType>("Water Department");
  const [selectedIssue, setSelectedIssue] = useState<CivicIssue | null>(null);
  
  // Status update form states
  const [statusNote, setStatusNote] = useState("");
  const [assignedEngineer, setAssignedEngineer] = useState("");

  // Filter issues based on assigned department
  const deptIssues = issues.filter((i) => i.department === selectedDept);

  // Statistics counters
  const totalCases = deptIssues.length;
  const pendingCases = deptIssues.filter((i) => i.status === "Reported" || i.status === "Verified").length;
  const inProgressCases = deptIssues.filter((i) => i.status === "Accepted" || i.status === "In Progress" || i.status === "In Inspection").length;
  const resolvedCases = deptIssues.filter((i) => i.status === "Resolved" || i.status === "Closed").length;

  const handleUpdateWorkflow = async (id: string, newStatus: IssueStatus) => {
    const operatorName = `Chief Office - ${selectedDept}`;
    await onUpdateStatus(id, newStatus, operatorName, statusNote);
    setStatusNote("");
    
    // Update active selectedIssue state so the detail panel refreshes with new timeline
    if (selectedIssue && selectedIssue.id === id) {
      const dbRes = await fetch("/api/issues");
      const list: CivicIssue[] = await dbRes.json();
      const updated = list.find((item) => item.id === id);
      if (updated) setSelectedIssue(updated);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8" id="authority-dashboard">
      {/* Top Selector Panel */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <CheckSquare className="w-7 h-7 text-emerald-600" />
              State Authority Operating Console
            </h1>
            <p className="text-slate-500 text-xs mt-1">
              Select your specific municipal department command terminal to manage assigned citizen tickets and AI advisories.
            </p>
          </div>

          <div className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
            SECURE SOLVER GATEWAY
          </div>
        </div>

        {/* Department tabs selector */}
        <div className="flex flex-wrap gap-2.5 pt-2">
          {departmentsList.map((dept) => (
            <button
              key={dept.name}
              onClick={() => {
                setSelectedDept(dept.name);
                setSelectedIssue(null);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
                selectedDept === dept.name
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span>{dept.icon}</span>
              {dept.name}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Counter Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <span className="block text-3xl font-extrabold text-slate-900">{totalCases}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Allocated Tickets</span>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <span className="block text-3xl font-extrabold text-amber-600">{pendingCases}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pending Audit</span>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <span className="block text-3xl font-extrabold text-blue-600">{inProgressCases}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Repair Work</span>
        </div>
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <span className="block text-3xl font-extrabold text-emerald-600">{resolvedCases}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Completed / Closed</span>
        </div>
      </div>

      {/* Main split viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ASSIGNED TICKETS LIST TABLE */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b pb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-slate-500" />
              Allocated Tickets Queue
            </h2>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase font-bold">
              {deptIssues.length} CASES CURRENTLY ACTIVE
            </span>
          </div>

          {deptIssues.length === 0 ? (
            <div className="text-center py-16 text-slate-400 italic space-y-2">
              <div className="text-3xl">🎉</div>
              <p className="text-xs font-semibold">Queue Clear! No active complaints reported for {selectedDept}.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {deptIssues.map((issue) => (
                <div
                  key={issue.id}
                  onClick={() => setSelectedIssue(issue)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition flex items-start justify-between gap-4 ${
                    selectedIssue?.id === issue.id
                      ? "border-emerald-600 bg-emerald-50/10 ring-1 ring-emerald-500/20"
                      : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                        issue.severity === "Critical"
                          ? "bg-red-600 text-white animate-pulse"
                          : issue.severity === "High"
                          ? "bg-orange-500 text-white"
                          : "bg-yellow-500 text-slate-900"
                      }`}>
                        {issue.severity}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">{issue.subcategory}</span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{issue.title}</h3>
                    
                    <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-500">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {issue.landmark}</span>
                      <span>•</span>
                      <span>Votes: {issue.upvotes}</span>
                    </div>
                  </div>

                  <div className="text-right space-y-1.5 flex flex-col items-end justify-between self-stretch">
                    <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-100">
                      {issue.status}
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono">{new Date(issue.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* WORKFLOW AND AI RECOMMENDER SIDE PANEL */}
        <div className="lg:col-span-5">
          {selectedIssue ? (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl space-y-6 sticky top-8">
              {/* Header details */}
              <div className="flex justify-between items-start border-b pb-4">
                <div>
                  <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-widest block">CASE DETAIL CARD</span>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug mt-1">{selectedIssue.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedIssue(null)}
                  className="text-xs text-slate-400 font-bold p-1 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              {/* Status and Action transitions */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider block">Operator Workflow Actions</span>
                
                {/* Status state badges */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleUpdateWorkflow(selectedIssue.id, "Accepted")}
                    className="py-2 px-1.5 bg-slate-900 text-white rounded-lg text-[10px] font-bold text-center hover:bg-slate-800 transition"
                  >
                    Accept Ticket
                  </button>
                  <button
                    onClick={() => handleUpdateWorkflow(selectedIssue.id, "In Progress")}
                    className="py-2 px-1.5 bg-sky-600 text-white rounded-lg text-[10px] font-bold text-center hover:bg-sky-500 transition"
                  >
                    Start Repairs
                  </button>
                  <button
                    onClick={() => handleUpdateWorkflow(selectedIssue.id, "Resolved")}
                    className="py-2 px-1.5 bg-emerald-600 text-white rounded-lg text-[10px] font-bold text-center hover:bg-emerald-500 transition"
                  >
                    Mark Resolved
                  </button>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200">
                  <input
                    type="text"
                    placeholder="Provide operator logs / status notes..."
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 bg-white"
                  />
                </div>
              </div>

              {/* AI RECOMMENDATION MATRIX */}
              <div className="bg-emerald-50/70 border border-emerald-100 rounded-3xl p-5 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-emerald-900 flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-emerald-700 animate-pulse" />
                    AI Dispatch Recommendations
                  </h4>
                  <span className="text-[8px] font-bold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded uppercase">
                    Gemini Recommender
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-medium">
                  <div className="bg-white/80 p-2.5 rounded-xl border border-emerald-100 flex items-center gap-2">
                    <User className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="text-[9px] text-slate-400 block font-bold uppercase">Required Team Size</span>
                      <span className="text-slate-800 font-bold">
                        {selectedIssue.severity === "Critical" ? "5 Specialists" : selectedIssue.severity === "High" ? "3 Engineers" : "1 Inspector"}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white/80 p-2.5 rounded-xl border border-emerald-100 flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    <div>
                      <span className="text-[9px] text-slate-400 block font-bold uppercase">Estimated Budget</span>
                      <span className="text-slate-800 font-bold">${selectedIssue.estimatedCost} USD</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/50 p-3 rounded-xl border border-emerald-100 text-xs">
                  <div className="flex items-center gap-1 font-extrabold text-emerald-900 text-[10px] uppercase tracking-wide mb-1">
                    <Hammer className="w-3.5 h-3.5" /> Needed Equipment & Materials
                  </div>
                  <p className="text-slate-600 font-medium text-xs leading-relaxed">
                    {selectedIssue.suggestedAction}
                  </p>
                </div>

                <div className="bg-red-50/70 p-3 rounded-xl border border-red-100 text-xs text-red-900">
                  <span className="font-extrabold text-[10px] text-red-800 block uppercase tracking-wide">AI Hazard Risk Statement:</span>
                  <p className="font-medium mt-0.5">"{selectedIssue.risk}"</p>
                </div>
              </div>

              {/* Case details logs */}
              <div className="text-xs space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Citizen Evidence Details</span>
                <p className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-slate-600 font-medium leading-relaxed">
                  "{selectedIssue.description}"
                </p>
              </div>

              {/* Comments operator logs */}
              <div className="space-y-3 pt-3 border-t border-slate-100 text-xs">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Workflow Timeline & Comments</span>
                <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1">
                  {selectedIssue.timeline?.map((ev, i) => (
                    <div key={i} className="text-[11px] font-medium text-slate-600 flex justify-between">
                      <span className="text-slate-800">● {ev.status} (By {ev.updatedBy})</span>
                      <span className="text-slate-400 font-mono">{new Date(ev.timestamp).toLocaleDateString([], { month: "short", day: "numeric" })}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 rounded-3xl p-8 border-2 border-dashed border-slate-200 text-center space-y-4 sticky top-8 py-16">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
                <Info className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900">Solver Selector</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto leading-normal">
                  Select any allocated citizen complaint from the active queue to update statuses, write operator timeline notes, or verify Gemini material budgets.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
