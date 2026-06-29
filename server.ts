import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
app.use(express.json({ limit: "50mb" }));
const PORT = 3000;

// Path to data file
const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Pre-seeded issues
const initialIssues = [
  {
    id: "issue-1",
    title: "Major pipeline leak near Sector 2",
    description: "Water is flowing heavily onto FC Road from an underground crack. It is causing massive traffic delay and wasting gallons of clean drinking water.",
    aiSummary: "A major pipeline leakage has been detected near FC Road, Sector 2. Water is flowing across the roadway and poses significant traffic hazards. Immediate inspection and valve shutdown by the Water Supply Department is recommended to prevent road erosion.",
    category: "Water Supply",
    subcategory: "Pipeline Leakage",
    severity: "High",
    status: "In Progress",
    latitude: 32,
    longitude: 45,
    landmark: "FC Road near Golden Gate Cafe",
    imageUrl: "https://images.unsplash.com/photo-1542013936693-8848e574047a?w=600&auto=format&fit=crop&q=60",
    department: "Water Department",
    confidence: 94,
    risk: "Flooding, road erosion, traffic accidents",
    emergency: false,
    suggestedAction: "Shut off water grid valve 2A immediately. Deploy heavy repair crew with high-power welding kits. Re-route local traffic via Sector 3 bypass.",
    estimatedCost: 1500,
    estimatedTime: "8 Hours",
    createdAt: new Date(Date.now() - 4 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    upvotes: 18,
    votedUsers: ["user-2", "user-3"],
    verifications: {
      "user-5": "Exists",
      "user-10": "Active",
    },
    comments: [
      {
        id: "c-1",
        author: "Parth Shinde",
        role: "Citizen",
        text: "This has been leaking since morning. Good to see authorities are working on it now.",
        createdAt: new Date(Date.now() - 3 * 3600000).toISOString()
      },
      {
        id: "c-2",
        author: "Chief Engineer K. Sen",
        role: "Authority",
        text: "Main valve has been closed. Excavator on site. Repairing pipeline segment.",
        createdAt: new Date(Date.now() - 2 * 3600000).toISOString()
      }
    ],
    timeline: [
      { status: "Reported", timestamp: new Date(Date.now() - 4 * 3600000).toISOString(), updatedBy: "System Finder" },
      { status: "Verified", timestamp: new Date(Date.now() - 3.5 * 3600000).toISOString(), updatedBy: "Community Audit" },
      { status: "Assigned", timestamp: new Date(Date.now() - 3 * 3600000).toISOString(), updatedBy: "AI Dispatcher" },
      { status: "In Progress", timestamp: new Date(Date.now() - 2 * 3600000).toISOString(), updatedBy: "Water Department" }
    ]
  },
  {
    id: "issue-2",
    title: "Large pothole in middle of Sector 4 lane",
    description: "A huge crater is formed on the industrial highway. Already two motorbikes fell into it last night.",
    aiSummary: "A large, critical pavement failure (pothole) has been identified in the central lane of the Industrial Sector 4 Expressway. The structural defect is roughly 1.2 meters in width and poses a high collision and crash risk for motorbikes and trucks.",
    category: "Road Infrastructure",
    subcategory: "Pavement Defect",
    severity: "High",
    status: "Assigned",
    latitude: 18,
    longitude: 78,
    landmark: "Sector 4 Industrial Exit 12B",
    imageUrl: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?w=600&auto=format&fit=crop&q=60",
    department: "Road Department",
    confidence: 97,
    risk: "Severe motorcycle crashes, tire punctures, traffic slowing",
    emergency: false,
    suggestedAction: "Cordon off central lane using barricades. Excavate loose debris and apply hot asphalt fill with vibro-roller compaction.",
    estimatedCost: 750,
    estimatedTime: "24 Hours",
    createdAt: new Date(Date.now() - 10 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 9 * 3600000).toISOString(),
    upvotes: 42,
    votedUsers: ["user-1"],
    verifications: {
      "user-1": "Exists",
      "user-4": "Exists"
    },
    comments: [
      {
        id: "c-3",
        author: "Officer Rao",
        role: "Authority",
        text: "Assigned to the North Road Repair unit. BARC Team dispatched to place early caution signs.",
        createdAt: new Date(Date.now() - 8 * 3600000).toISOString()
      }
    ],
    timeline: [
      { status: "Reported", timestamp: new Date(Date.now() - 10 * 3600000).toISOString(), updatedBy: "System Finder" },
      { status: "Verified", timestamp: new Date(Date.now() - 9.5 * 3600000).toISOString(), updatedBy: "Community Audit" },
      { status: "Assigned", timestamp: new Date(Date.now() - 9 * 3600000).toISOString(), updatedBy: "Road Department" }
    ]
  },
  {
    id: "issue-3",
    title: "Live sparking electrical wire on Sector 1 sidewalk",
    description: "An electric wire from the transformer has fallen on the street near Sector 1 Market. Sparking heavily since it rained.",
    aiSummary: "An active power cable discharge / sparking electrical hazard has occurred on the pedestrian walkway near Sector 1 Market Square. Immediate emergency grid shutoff by the Electricity Board is required to prevent electrocution.",
    category: "Power Grid",
    subcategory: "Exposed Wire / Discharge",
    severity: "Critical",
    status: "Reported",
    latitude: 56,
    longitude: 32,
    landmark: "Transformer behind Central Grocery",
    imageUrl: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&auto=format&fit=crop&q=60",
    department: "Electricity Board",
    confidence: 99,
    risk: "Fatal shock hazard, fire, local blackouts",
    emergency: true,
    suggestedAction: "De-energize Sector 1 grid zone B-14 immediately. Deploy specialized live-line crew with safety gloves and line clamps. Replace insulated cable sheath.",
    estimatedCost: 450,
    estimatedTime: "2 Hours",
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 15 * 60000).toISOString(),
    upvotes: 110,
    votedUsers: [],
    verifications: {},
    comments: [
      {
        id: "c-4",
        author: "AI Safety Dispatcher",
        role: "AI Analyst",
        text: "URGENT: Electrical Hazard identified with 99% confidence. Fire department and electric emergency grid team alerted.",
        createdAt: new Date(Date.now() - 14 * 60000).toISOString()
      }
    ],
    timeline: [
      { status: "Reported", timestamp: new Date(Date.now() - 15 * 60000).toISOString(), updatedBy: "System Finder" }
    ]
  }
];

// Initialize database file
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ issues: initialIssues }, null, 2));
}

// Read database
function readDB() {
  try {
    const data = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading db.json, resetting to default.", error);
    return { issues: initialIssues };
  }
}

// Write database
function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error writing db.json", error);
  }
}

// Lazy initialization of Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGemini() {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// --- API ENDPOINTS ---

// Get all issues
app.get("/api/issues", (req, res) => {
  const db = readDB();
  res.json(db.issues);
});

// Create new issue
app.post("/api/issues", (req, res) => {
  const db = readDB();
  const newIssue = {
    id: `issue-${Date.now()}`,
    comments: [],
    upvotes: 0,
    votedUsers: [],
    verifications: {},
    timeline: [
      {
        status: "Reported",
        timestamp: new Date().toISOString(),
        updatedBy: "Citizen Reporter",
      },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...req.body,
  };
  
  db.issues.unshift(newIssue);
  writeDB(db);
  res.status(201).json(newIssue);
});

// Update issue status (Workflow)
app.post("/api/issues/:id/status", (req, res) => {
  const { id } = req.params;
  const { status, updatedBy, note } = req.body;
  
  const db = readDB();
  const issueIndex = db.issues.findIndex((i: any) => i.id === id);
  
  if (issueIndex === -1) {
    return res.status(404).json({ error: "Issue not found" });
  }
  
  const issue = db.issues[issueIndex];
  issue.status = status;
  issue.updatedAt = new Date().toISOString();
  issue.timeline.push({
    status,
    timestamp: new Date().toISOString(),
    updatedBy: updatedBy || "System Admin",
    note: note || ""
  });
  
  db.issues[issueIndex] = issue;
  writeDB(db);
  res.json(issue);
});

// Upvote an issue / Join duplicate report
app.post("/api/issues/:id/upvote", (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;
  
  const db = readDB();
  const issueIndex = db.issues.findIndex((i: any) => i.id === id);
  
  if (issueIndex === -1) {
    return res.status(404).json({ error: "Issue not found" });
  }
  
  const issue = db.issues[issueIndex];
  if (!issue.votedUsers) issue.votedUsers = [];
  
  if (issue.votedUsers.includes(userId)) {
    // Already voted, remove vote (toggle)
    issue.votedUsers = issue.votedUsers.filter((u: string) => u !== userId);
    issue.upvotes = Math.max(0, issue.upvotes - 1);
  } else {
    // Add vote
    issue.votedUsers.push(userId);
    issue.upvotes += 1;
  }
  
  db.issues[issueIndex] = issue;
  writeDB(db);
  res.json(issue);
});

// Add citizen or authority comment
app.post("/api/issues/:id/comment", (req, res) => {
  const { id } = req.params;
  const { author, role, text } = req.body;
  
  const db = readDB();
  const issueIndex = db.issues.findIndex((i: any) => i.id === id);
  
  if (issueIndex === -1) {
    return res.status(404).json({ error: "Issue not found" });
  }
  
  const issue = db.issues[issueIndex];
  const newComment = {
    id: `comment-${Date.now()}`,
    author,
    role,
    text,
    createdAt: new Date().toISOString()
  };
  
  issue.comments.push(newComment);
  db.issues[issueIndex] = issue;
  writeDB(db);
  res.json(issue);
});

// Verify issue status (exists, fake, active, etc.)
app.post("/api/issues/:id/verify", (req, res) => {
  const { id } = req.params;
  const { userId, status } = req.body; // status: 'Exists' | 'Resolved' | 'Fake' | 'Active'
  
  const db = readDB();
  const issueIndex = db.issues.findIndex((i: any) => i.id === id);
  
  if (issueIndex === -1) {
    return res.status(404).json({ error: "Issue not found" });
  }
  
  const issue = db.issues[issueIndex];
  if (!issue.verifications) issue.verifications = {};
  
  issue.verifications[userId] = status;
  
  // If we reach 5 "Fake" verifications, we might flag or demote issue
  // If we reach 5 "Resolved" verifications, suggest status change to Resolved
  
  db.issues[issueIndex] = issue;
  writeDB(db);
  res.json(issue);
});

// --- AI INTELLIGENCE GATEWAYS (GEMINI PROXIES) ---

// Vision & NLP Multi-agent analysis of issue (triggers image or text analysis)
app.post("/api/analyze-issue", async (req, res) => {
  const { description, imageBase64, mimeType } = req.body;
  const ai = getGemini();

  if (!ai) {
    // Return mock analysis when no API key is available
    console.log("Simulating AI Vision & NLP analysis.");
    const isWater = /water|pipe|leak|flood/i.test(description || "");
    const isFire = /fire|smoke|spark|burn/i.test(description || "");
    const isElectricity = /wire|electric|power|transformer|light/i.test(description || "");
    const isRoad = /pothole|road|asphalt|crater|pavement/i.test(description || "");

    let category = "General Infrastructure";
    let subcategory = "Reported Defect";
    let severity = "Moderate";
    let department = "Sanitation Department";
    let emergency = false;
    let risk = "General safety hazard";
    let suggestedAction = "Dispatch inspection team to assess structural conditions.";
    let estimatedCost = 350;
    let estimatedTime = "48 Hours";

    if (isWater) {
      category = "Water Supply";
      subcategory = "Pipeline Leakage";
      severity = "High";
      department = "Water Department";
      risk = "Local flooding, soil erosion, and water wastage";
      suggestedAction = "Isolate the main grid valve and replace ruptured gasket/pipe segment.";
      estimatedCost = 1200;
      estimatedTime = "8 Hours";
    } else if (isFire) {
      category = "Emergency Services";
      subcategory = "Active Fire / Smoke";
      severity = "Critical";
      department = "Fire Department";
      emergency = true;
      risk = "Explosion risk, personal injury, structural destruction";
      suggestedAction = "Dispatch emergency pumpers. Set perimeter cordon. De-energize nearby electrical links.";
      estimatedCost = 2500;
      estimatedTime = "1 Hour";
    } else if (isElectricity) {
      category = "Power Grid";
      subcategory = "Exposed Wiring / Discharge";
      severity = "Critical";
      department = "Electricity Board";
      emergency = true;
      risk = "Fatal electric shocks, circuit explosions, area blackout";
      suggestedAction = "Trigger automatic breaker relay shutoff for grid Sector A. Deploy line insulation team.";
      estimatedCost = 600;
      estimatedTime = "3 Hours";
    } else if (isRoad) {
      category = "Road Infrastructure";
      subcategory = "Pavement Defect";
      severity = "High";
      department = "Road Department";
      risk = "Vehicle crash risk, structural degradation of high-speed roadway";
      suggestedAction = "Apply fast-dry asphalt patching compound with immediate machine rolling compaction.";
      estimatedCost = 800;
      estimatedTime = "24 Hours";
    }

    const mockResponse = {
      title: (description ? description.slice(0, 45) : "Reported Civic Hazard"),
      category,
      subcategory,
      severity,
      department,
      confidence: 96,
      risk,
      emergency,
      suggestedAction,
      estimatedCost,
      estimatedTime,
      aiSummary: `An automated citizen report regarding '${description || "unspecified hazard"}' has been compiled. AI Agent analysis assigns high probability to a '${category}' condition requiring the attention of the '${department}'.`
    };

    return res.json(mockResponse);
  }

  try {
    // Real Gemini call
    let prompt = "Analyze the provided citizen civic issue report. Determine: Title, Category, Subcategory, Severity (one of: Minor, Moderate, High, Critical), Department (one of: 'Road Department', 'Water Department', 'Police', 'Fire Department', 'Electricity Board', 'Sanitation Department'), Confidence Score (integer percentage 0-100), Risk Statement, Emergency Flag (boolean), Detailed Suggested Action for Solver, Estimated Repair Cost in USD (integer), Estimated Repair Time (string), and a beautiful, formal generated Summary Report (2-3 sentences, written formally like an incident operator).";

    if (description) {
      prompt += `\nCitizen provided text: "${description}"`;
    }

    const contents: any[] = [];
    if (imageBase64 && mimeType) {
      contents.push({
        inlineData: {
          mimeType: mimeType,
          data: imageBase64,
        }
      });
    }
    contents.push({ text: prompt });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A short descriptive title for the issue" },
            category: { type: Type.STRING, description: "Broad category, e.g. Road, Water, Electricity" },
            subcategory: { type: Type.STRING, description: "Subcategory of issue" },
            severity: { type: Type.STRING, description: "Minor, Moderate, High, or Critical" },
            department: { type: Type.STRING, description: "Assigned department (Road Department, Water Department, Police, Fire Department, Electricity Board, Sanitation Department)" },
            confidence: { type: Type.INTEGER, description: "Confidence percentage of AI detection" },
            risk: { type: Type.STRING, description: "Risks posed if left unfixed" },
            emergency: { type: Type.BOOLEAN, description: "True if fire, active explosion, crash, active flood, live spark" },
            suggestedAction: { type: Type.STRING, description: "Action recommended for the repair engineer" },
            estimatedCost: { type: Type.INTEGER, description: "Repair cost in USD" },
            estimatedTime: { type: Type.STRING, description: "Time e.g. 2 Hours, 24 Hours, 3 Days" },
            aiSummary: { type: Type.STRING, description: "Formal generated report summary (2-3 elegant sentences)" }
          },
          required: ["title", "category", "subcategory", "severity", "department", "confidence", "risk", "emergency", "suggestedAction", "estimatedCost", "estimatedTime", "aiSummary"]
        }
      }
    });

    const parsedData = JSON.parse(response.text?.trim() || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini API processing failed:", err);
    res.status(500).json({ error: "AI Processing Error", details: err.message });
  }
});

// Prediction Agent Endpoint: Generates dynamic predictions of civic failures based on current reports
app.get("/api/ai-predictions", async (req, res) => {
  const db = readDB();
  const ai = getGemini();

  const totalIssuesCount = db.issues.length;
  const categoriesCount = db.issues.reduce((acc: any, curr: any) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {});

  if (!ai) {
    // Mock predictive intelligence
    const mockPredictions = [
      {
        id: "pred-1",
        sector: "Sector 2 (North-West)",
        issueType: "Water Grid Fatigue",
        probability: 78,
        timeframe: "Next 14 Days",
        reason: "Sector 2 has registered 4 pipe bursts within 300 meters. The local hydraulic pressure levels indicate an active stress pattern on the old 1980 cast iron pipelines.",
        impact: "Severe water pressure drop across Sector 2 Business Center, potential minor sinkhole formation."
      },
      {
        id: "pred-2",
        sector: "Sector 4 (South-West)",
        issueType: "Road Asphalt Crumbling",
        probability: 64,
        timeframe: "Next 30 Days",
        reason: "Severe traffic loads from heavy trucks near Industrial Exit 12B paired with rain leaks is causing base-layer asphalt erosion.",
        impact: "Formation of 5-8 new deep potholes along the main cargo channel."
      },
      {
        id: "pred-3",
        sector: "Sector 1 (North-East)",
        issueType: "Local Power Transformer Overload",
        probability: 85,
        timeframe: "Next 7 Days",
        reason: "High summer temperatures and peak air-conditioning demands near Sector 1 Market are spiking transformer load limits by 115%.",
        impact: "Power trip blackouts affecting up to 450 residential buildings."
      }
    ];
    return res.json({ predictions: mockPredictions });
  }

  try {
    const prompt = `Based on the following active city complaints count: Total reports = ${totalIssuesCount}. Categories are ${JSON.stringify(categoriesCount)}. 
    Act as the "F2S Predictive Maintenance AI Agent". Formulate exactly 3 distinct, highly realistic failure predictions for different city sectors. For each prediction, include Sector, IssueType, Probability (integer percentage), Timeframe, Reason, and Impact.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            predictions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  sector: { type: Type.STRING, description: "Virtual city sector affected" },
                  issueType: { type: Type.STRING, description: "What failure is predicted" },
                  probability: { type: Type.INTEGER, description: "Probability percentage" },
                  timeframe: { type: Type.STRING, description: "Estimated timeframe, e.g. Next 7 Days" },
                  reason: { type: Type.STRING, description: "Scientific or logical reasoning based on active reports" },
                  impact: { type: Type.STRING, description: "Potential severity impact on citizens" }
                },
                required: ["sector", "issueType", "probability", "timeframe", "reason", "impact"]
              }
            }
          },
          required: ["predictions"]
        }
      }
    });

    const parsedPredictions = JSON.parse(response.text?.trim() || '{"predictions": []}');
    // Ensure IDs exist
    if (parsedPredictions.predictions) {
      parsedPredictions.predictions = parsedPredictions.predictions.map((p: any, idx: number) => ({
        id: `pred-${idx + 1}-${Date.now()}`,
        ...p
      }));
    }
    res.json(parsedPredictions);
  } catch (err: any) {
    res.status(500).json({ error: "Prediction generation failed", details: err.message });
  }
});

// Route Checker AI Agent: Checks a citizen's route and warns of any reported hazards
app.post("/api/route-check", async (req, res) => {
  const { start, destination } = req.body;
  const db = readDB();
  const ai = getGemini();

  // Find any active HIGH or CRITICAL issues to simulate hazards on route
  const hazards = db.issues.filter((i: any) => 
    (i.severity === "Critical" || i.severity === "High") && 
    (i.status !== "Resolved" && i.status !== "Closed")
  ).map((i: any) => ({
    id: i.id,
    title: i.title,
    severity: i.severity,
    category: i.category,
    landmark: i.landmark
  }));

  if (!ai) {
    // Mock response
    const foundHazards = hazards.slice(0, 2);
    const hasHazard = foundHazards.length > 0;

    return res.json({
      safe: !hasHazard,
      alternativeRouteSuggested: hasHazard,
      hazardsFound: foundHazards,
      aiReport: hasHazard 
        ? `Warning: Your route from ${start} to ${destination} intercepts active civic hazards. We detected a ${foundHazards[0]?.severity} hazard (${foundHazards[0]?.title}) near ${foundHazards[0]?.landmark}. We suggest taking the Sector 3 Bypass route, which adds 4 minutes to your travel but avoids waterlogging and electrical discharge zones completely.`
        : `Route Clear! No high-severity or critical hazards reported along the direct pathway between ${start} and ${destination}. Enjoy a safe journey.`
    });
  }

  try {
    const prompt = `A citizen wants to travel from "${start}" to "${destination}". Here are the active high-severity city hazards currently registered in the operatiing system database: ${JSON.stringify(hazards)}.
    Determine if this route intersects with any hazards, generate an alert response explaining the hazards (if any), propose a concrete safer alternative route, and write a helpful safety summary as the Route Agent.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            safe: { type: Type.BOOLEAN, description: "True if no major hazards are in route" },
            alternativeRouteSuggested: { type: Type.BOOLEAN },
            hazardsFound: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  severity: { type: Type.STRING },
                  landmark: { type: Type.STRING }
                }
              }
            },
            aiReport: { type: Type.STRING, description: "2-3 sentence personalized safety routing advisory" }
          },
          required: ["safe", "alternativeRouteSuggested", "hazardsFound", "aiReport"]
        }
      }
    });

    const advisory = JSON.parse(response.text?.trim() || "{}");
    res.json(advisory);
  } catch (err: any) {
    res.status(500).json({ error: "Routing computation failed", details: err.message });
  }
});

// --- VITE MIDDLEWARE SETUP ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`F2S Civic OS Server running on http://localhost:${PORT}`);
  });
}

startServer();
