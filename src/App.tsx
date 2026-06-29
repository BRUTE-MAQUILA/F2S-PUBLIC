import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import MapExplorer from "./components/MapExplorer";
import FinderDashboard from "./components/FinderDashboard";
import AuthorityDashboard from "./components/AuthorityDashboard";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import { CivicIssue, IssueStatus } from "./types";
import { Map, AlertTriangle, CheckCircle, Award, BarChart2, User, Plus, Phone, Bell, Clock, ShieldAlert, Zap, Layers, Sparkles, ChevronRight, X, Info, RefreshCw } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"landing" | "report" | "map" | "solver" | "analytics">("landing");
  const [issues, setIssues] = useState<CivicIssue[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // User session state
  const [userId] = useState("user-parth-10");
  const [userName] = useState("Parth Ramesh Shinde");
  const [userRole, setUserRole] = useState<"Citizen" | "Authority" | "Analyst">("Citizen");

  // Notification Toast states
  const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "warning" | "error" | "info" }>({
    show: false,
    message: "",
    type: "success",
  });

  const showToast = (message: string, type: "success" | "warning" | "error" | "info" = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4500);
  };

  // Fetch all issues from server on mount
  const fetchIssues = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/issues");
      const data = await res.json();
      setIssues(data);
    } catch (err) {
      console.error("Failed to load issues", err);
      showToast("Could not sync with municipal database.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  // API Call: Report Issue
  const handleReportIssue = async (issueData: any) => {
    try {
      const res = await fetch("/api/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(issueData),
      });
      const newIssue = await res.json();
      setIssues((prev) => [newIssue, ...prev]);
      
      if (newIssue.emergency) {
        showToast("CRITICAL EMERGENCY LOGGED! Responders dispatched.", "warning");
      } else {
        showToast("Civic Issue successfully logged and analyzed by Gemini.", "success");
      }
      setActiveTab("map"); // Jump to Map to inspect the pin
    } catch (err) {
      console.error("Reporting issue failed", err);
      showToast("Reporting network failure.", "error");
    }
  };

  // API Call: Upvote / Join Report
  const handleUpvote = async (id: string) => {
    try {
      const res = await fetch(`/api/issues/${id}/upvote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const updatedIssue = await res.json();
      
      setIssues((prev) => prev.map((i) => (i.id === id ? updatedIssue : i)));
      showToast("Vote successfully registered. Duplicate reports cluster joined.", "success");
    } catch (err) {
      console.error("Upvote failed", err);
      showToast("Upvoting failed.", "error");
    }
  };

  // API Call: Verify report status
  const handleVerify = async (id: string, status: "Exists" | "Resolved" | "Fake" | "Active") => {
    try {
      const res = await fetch(`/api/issues/${id}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, status }),
      });
      const updatedIssue = await res.json();
      
      setIssues((prev) => prev.map((i) => (i.id === id ? updatedIssue : i)));
      showToast(`Verification logged: marked as [${status}]`, "success");
    } catch (err) {
      console.error("Verification failed", err);
      showToast("Verification failed.", "error");
    }
  };

  // API Call: Operator Comment
  const handleAddComment = async (id: string, commentText: string) => {
    const authorName = userRole === "Citizen" ? userName : `Office Administrator`;
    const roleString = userRole === "Citizen" ? "Citizen" : "Authority";

    try {
      const res = await fetch(`/api/issues/${id}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author: authorName, role: roleString, text: commentText }),
      });
      const updatedIssue = await res.json();
      setIssues((prev) => prev.map((i) => (i.id === id ? updatedIssue : i)));
      showToast("Operator comment posted to audit logs.", "success");
    } catch (err) {
      console.error("Adding comment failed", err);
      showToast("Failed to post comment.", "error");
    }
  };

  // API Call: Status Workflow Transitions
  const handleUpdateStatus = async (id: string, status: IssueStatus, updatedBy: string, note?: string) => {
    try {
      const res = await fetch(`/api/issues/${id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, updatedBy, note }),
      });
      const updatedIssue = await res.json();
      
      setIssues((prev) => prev.map((i) => (i.id === id ? updatedIssue : i)));
      showToast(`Workflow status updated to [${status}]`, "success");
    } catch (err) {
      console.error("Updating status failed", err);
      showToast("Workflow transition failed.", "error");
    }
  };

  // Helper stats for landing card counters
  const landingStats = {
    total: issues.length + 154, // seeded + offset
    resolved: issues.filter((i) => i.status === "Resolved" || i.status === "Closed").length + 98,
    activeAuthorities: 14,
    cities: 1,
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none" id="f2s-application-root">
      {/* HEADER BAR */}
      <header className="bg-slate-900 border-b border-slate-800 text-white py-3 px-6 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo and Tagline */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("landing")}>
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center font-black tracking-widest text-lg text-white shadow">
              F2S
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-widest block text-slate-100">CIVIC EMERGENCY OS</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Find • Analyze • Alert • Solve</span>
            </div>
          </div>

          {/* Navigation links */}
          <nav className="flex items-center gap-1.5 md:gap-3 text-xs font-bold text-slate-300">
            <button
              onClick={() => setActiveTab("landing")}
              className={`px-3 py-2 rounded-xl transition ${
                activeTab === "landing" ? "bg-slate-800 text-white" : "hover:bg-slate-800/50"
              }`}
            >
              Home
            </button>
            <button
              id="nav-report"
              onClick={() => {
                setUserRole("Citizen");
                setActiveTab("report");
              }}
              className={`px-3 py-2 rounded-xl transition ${
                activeTab === "report" ? "bg-slate-800 text-white" : "hover:bg-slate-800/50"
              }`}
            >
              Report Fault
            </button>
            <button
              id="nav-map"
              onClick={() => setActiveTab("map")}
              className={`px-3 py-2 rounded-xl transition ${
                activeTab === "map" ? "bg-slate-800 text-white" : "hover:bg-slate-800/50"
              }`}
            >
              Live Map
            </button>
            <button
              id="nav-solver"
              onClick={() => {
                setUserRole("Authority");
                setActiveTab("solver");
              }}
              className={`px-3 py-2 rounded-xl transition ${
                activeTab === "solver" ? "bg-slate-800 text-white" : "hover:bg-slate-800/50"
              }`}
            >
              Solver Terminal
            </button>
            <button
              id="nav-analytics"
              onClick={() => {
                setUserRole("Analyst");
                setActiveTab("analytics");
              }}
              className={`px-3 py-2 rounded-xl transition ${
                activeTab === "analytics" ? "bg-slate-800 text-white" : "hover:bg-slate-800/50"
              }`}
            >
              Command Analytics
            </button>
          </nav>

          {/* User Profile / Hackathon Role Switcher */}
          <div className="flex items-center gap-3">
            {/* Live Clock */}
            <div className="hidden lg:flex flex-col text-right pr-3 border-r border-slate-800 text-[10px] font-mono text-slate-400">
              <span className="font-bold uppercase tracking-wider text-emerald-400">Status: Active</span>
              <span>UTC: {new Date().toISOString().slice(11, 16)}</span>
            </div>

            {/* Quick role selector dropdown */}
            <div className="relative group">
              <button className="bg-slate-800 hover:bg-slate-700 px-3.5 py-1.5 rounded-xl text-[11px] font-bold text-slate-200 border border-slate-700/60 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                Role: <span className="text-white">{userRole}</span>
              </button>

              <div className="absolute right-0 mt-1 hidden group-hover:block bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-1 z-50 w-36 space-y-0.5 text-slate-300">
                <button
                  onClick={() => {
                    setUserRole("Citizen");
                    setActiveTab("report");
                    showToast("Switched session: Citizen Parth", "info");
                  }}
                  className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-slate-800 hover:text-white rounded font-semibold"
                >
                  Finder (Citizen)
                </button>
                <button
                  onClick={() => {
                    setUserRole("Authority");
                    setActiveTab("solver");
                    showToast("Switched session: Solver Authority Chief", "info");
                  }}
                  className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-slate-800 hover:text-white rounded font-semibold"
                >
                  Solver (Authority)
                </button>
                <button
                  onClick={() => {
                    setUserRole("Analyst");
                    setActiveTab("analytics");
                    showToast("Switched session: Analyst Command", "info");
                  }}
                  className="w-full text-left text-xs px-2.5 py-1.5 hover:bg-slate-800 hover:text-white rounded font-semibold"
                >
                  AI Analyst
                </button>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* ALERT TOAST NOTIFICATION BANNER */}
      {toast.show && (
        <div
          id="toast-notification"
          className={`fixed bottom-6 right-6 z-50 max-w-sm rounded-2xl p-4 shadow-2xl border flex items-start gap-3 transform translate-y-0 transition-transform duration-300 animate-bounce ${
            toast.type === "success"
              ? "bg-emerald-900 text-emerald-50 border-emerald-800"
              : toast.type === "warning"
              ? "bg-amber-950 text-amber-50 border-amber-900"
              : toast.type === "error"
              ? "bg-red-950 text-red-50 border-red-900"
              : "bg-slate-900 text-white border-slate-800"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          ) : toast.type === "warning" ? (
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
          ) : (
            <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-1">
            <span className="font-extrabold text-xs block uppercase tracking-wider">
              {toast.type === "success" ? "System Success" : toast.type === "warning" ? "Critical Emergency Warning" : "System Alert"}
            </span>
            <p className="text-xs font-semibold leading-relaxed text-slate-300">
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => setToast((prev) => ({ ...prev, show: false }))}
            className="text-slate-400 hover:text-white font-bold ml-auto text-xs shrink-0 self-start p-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* MAIN VIEW CONTENT CONTAINER */}
      {isLoading ? (
        <div className="flex-grow flex items-center justify-center bg-slate-50 py-32 space-y-3 flex-col">
          <RefreshCw className="w-10 h-10 text-emerald-600 animate-spin" />
          <p className="text-xs text-slate-500 font-bold font-mono">Syncing with Verdant City Operations center...</p>
        </div>
      ) : (
        <div className="flex-grow">
          {activeTab === "landing" && (
            <LandingPage
              onStartReport={() => {
                setUserRole("Citizen");
                setActiveTab("report");
              }}
              onExploreMap={() => setActiveTab("map")}
              onOpenAnalytics={() => {
                setUserRole("Analyst");
                setActiveTab("analytics");
              }}
              stats={landingStats}
            />
          )}

          {activeTab === "report" && (
            <FinderDashboard
              issues={issues}
              userId={userId}
              onReportIssue={handleReportIssue}
              onUpvote={handleUpvote}
              onExploreMap={() => setActiveTab("map")}
            />
          )}

          {activeTab === "map" && (
            <MapExplorer
              issues={issues}
              userId={userId}
              onUpvote={handleUpvote}
              onVerify={handleVerify}
              onAddComment={handleAddComment}
            />
          )}

          {activeTab === "solver" && (
            <AuthorityDashboard
              issues={issues}
              onUpdateStatus={handleUpdateStatus}
              onAddComment={handleAddComment}
            />
          )}

          {activeTab === "analytics" && (
            <AnalyticsDashboard
              issues={issues}
            />
          )}
        </div>
      )}
    </div>
  );
}
