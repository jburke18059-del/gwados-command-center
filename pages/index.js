import Head from "next/head";
import { useState, useEffect, useRef } from "react";

const ROADMAPS = {
  "Brand Building": [
    { week: "1-2", title: "Identity & Foundation", tasks: ["Choose your brand name and secure all handles", "Define your brand colors, vibe, and aesthetic", "Write your 2-sentence bio for every platform", "Get a professional photo or create your brand logo", "Set up Beacons.ai link-in-bio page"] },
    { week: "3-4", title: "Platform Setup", tasks: ["Optimize every social profile with keywords", "Post your first 5 pieces of content", "Set up a content calendar (3-5 posts/week)", "Join 10 Facebook groups in your niche", "Research the top 20 hashtags in your lane"] },
    { week: "5-6", title: "Content Engine", tasks: ["Post daily on TikTok for 14 days straight", "Film 3 behind-the-scenes videos", "Start the 15x15 comment rule (comment on 15 posts daily)", "Reach out to 5 artists for collabs", "Post one educational/value video per week"] },
    { week: "7-8", title: "Audience Growth", tasks: ["Analyze your best performing content — double down", "Run a free giveaway or challenge", "Do your first Instagram or TikTok LIVE", "Submit your content to 3 music pages for reposting", "Get featured on one local blog or podcast"] },
    { week: "9-10", title: "Credibility Building", tasks: ["Collect 5 testimonials or quotes from people you have helped", "Build your EPK (Electronic Press Kit)", "Pitch yourself to 3 playlists or blogs via SubmitHub", "Create a highlight reel of your best moments", "Apply to one local award, showcase, or feature"] },
    { week: "11-12", title: "Scale & Monetize", tasks: ["Launch your first paid offer to your audience", "Set up a mailing list and get first 50 subscribers", "Create a content repurposing system (1 video = 5 posts)", "Plan your next 90 days with bigger goals", "Celebrate your wins — document the journey"] },
  ],
  "Beat & Product Sales": [
    { week: "1-2", title: "Store & Accounts Setup", tasks: ["Set up BeatStars profile (upload 5 beats minimum)", "Register with ASCAP or BMI as producer", "Set up PayPal Business and Cash App", "Create HoneyBook or Wave account for invoicing", "Write clear licensing terms for your beats"] },
    { week: "3-4", title: "Product & Pricing", tasks: ["Set your non-exclusive lease price ($25-50)", "Set your exclusive price (10-15x your lease)", "Create a starter pack bundle (3 beats, 1 price)", "Record your producer tag and add to every beat", "Upload 10 beats tagged and SEO-optimized on BeatStars"] },
    { week: "5-6", title: "Marketing & Visibility", tasks: ["Post a speed-beat video on TikTok and Instagram daily", "DM 10 artists per week with a free beat", "Join 5 Facebook groups where artists buy beats", "Comment on 15 rapper/artist posts per day", "Create a YouTube channel for beat playthroughs"] },
    { week: "7-8", title: "First Sales Push", tasks: ["Run a limited-time exclusive sale on your top 3 beats", "Offer 1 free custom beat to a rising artist", "Follow up with every artist who downloaded a free beat", "Post client testimonials or placement announcements", "Set up email capture — offer a free beat for email"] },
    { week: "9-10", title: "Scale Sales", tasks: ["Upload 5 new beats per week consistently", "Start a beat subscription ($9.99/month for 2 leases)", "Apply to music sync libraries (Musicbed, Artlist)", "Create a sample pack and list on Gumroad", "Reach out to 5 YouTube content creators for licensing"] },
    { week: "11-12", title: "Passive Income Systems", tasks: ["Set up automated email sequence for new subscribers", "List beats on 3 platforms (BeatStars, Airbit, Traktrain)", "Apply for YouTube Content ID for your beats", "Create a producer course outline (future income stream)", "Analyze your top-selling beats — make more of that style"] },
  ],
  "Consistent Bookings": [
    { week: "1-2", title: "Setup & Positioning", tasks: ["Define your services and rates clearly", "Create a professional booking page or form", "Build your portfolio (3 examples of work)", "Write your pitch email template", "Set up Google Business profile if local"] },
    { week: "3-4", title: "Finding Opportunities", tasks: ["List 20 local venues, studios, and promoters", "Find 10 open mics and sign up for 3", "Search Facebook groups for booking opportunities", "Join SoundBetter and AirGigs profiles", "Message 10 potential clients this week"] },
    { week: "5-6", title: "First Bookings", tasks: ["Send 5 pitch emails to venues or clients", "Follow up on every inquiry within 24 hours", "Offer a discounted rate for first-time clients", "Ask every client for a referral after the session", "Post a testimonial or win on social media"] },
    { week: "7-8", title: "Build Reputation", tasks: ["Document every session with photos or short clips", "Collect 3 written testimonials", "List yourself on local event directories", "Network at 2 industry events this month", "Ask past clients to rebook"] },
    { week: "9-10", title: "Consistent Pipeline", tasks: ["Set a goal: 4 bookings per month minimum", "Create a referral system (give $20 for referrals)", "Reach out to agencies and management companies", "Raise your rates by 20% for new clients", "Build a retainer offer for repeat clients"] },
    { week: "11-12", title: "Scale & Automate", tasks: ["Set up a proper booking calendar (Calendly)", "Create packages for different budget levels", "Hire or collab with someone to share overflow bookings", "Track your monthly booking revenue", "Plan your pricing strategy for the next year"] },
  ],
  "Streaming Milestones": [
    { week: "1-2", title: "Release Ready", tasks: ["Finish and mix your track to professional quality", "Set up DistroKid or TuneCore account", "Create eye-catching cover art (3000x3000px)", "Write your track description and bio for DSPs", "Schedule your release date (3-4 weeks out)"] },
    { week: "3-4", title: "Pre-Release Marketing", tasks: ["Post 5 teaser clips on TikTok and Instagram", "Pitch to 10 playlist curators via SubmitHub", "Email 50 people in your network about the release", "Post a countdown to release on all platforms", "Create a release day social media plan"] },
    { week: "5-6", title: "Release Week", tasks: ["Post on every platform release day", "Do a TikTok or Instagram LIVE for the release", "Ask 20 friends and fans to share the song", "Submit to blog premieres and music pages", "Comment and engage on every post about your song"] },
    { week: "7-8", title: "Post-Release Push", tasks: ["Create a lyric video or visualizer", "Pitch your song to 5 more playlists", "Post weekly content about the song (making-of, story)", "Reach out to local radio stations", "Analyze Spotify for Artists data — act on it"] },
    { week: "9-10", title: "Audience Building", tasks: ["Pre-save campaign for your next release", "Grow TikTok by posting clips daily", "Engage with every comment and DM about your music", "Build a mailing list from your streaming audience", "Collab with one artist to cross-promote"] },
    { week: "11-12", title: "Compound Growth", tasks: ["Release a follow-up single using momentum", "Pitch your catalog to sync licensing platforms", "Set your next milestone (10x current streams)", "Build a consistent release schedule", "Document your streaming journey for content"] },
  ],
};

const RESOURCES = [
  { cat: "💰 PRO & Royalties", color: "#facc15", items: [["ASCAP", "ascap.com"], ["BMI", "bmi.com"], ["SoundExchange", "soundexchange.com"], ["Copyright Office", "copyright.gov"]] },
  { cat: "🎵 Distribution", color: "#22c55e", items: [["DistroKid", "distrokid.com"], ["TuneCore", "tunecore.com"], ["CD Baby", "cdbaby.com"]] },
  { cat: "🎛️ Beat Platforms", color: "#a855f7", items: [["BeatStars", "beatstars.com"], ["Airbit", "airbit.com"], ["Traktrain", "traktrain.com"]] },
  { cat: "🎚️ Engineering", color: "#c084fc", items: [["SoundBetter", "soundbetter.com"], ["AirGigs", "airgigs.com"]] },
  { cat: "📱 Social & Brand", color: "#38bdf8", items: [["Beacons.ai", "beacons.ai"], ["NameCheckr", "namecheckr.com"], ["Canva", "canva.com"], ["SubmitHub", "submithub.com"]] },
  { cat: "💸 Money & Invoicing", color: "#22c55e", items: [["Wave", "waveapps.com"], ["HoneyBook", "honeybook.com"], ["PayPal Business", "paypal.com"]] },
];

const C = {
  bg: "#08000f", surface: "#0f0020", card: "#1a0035", border: "#2d1050", borderl: "#4a1a7a",
  purple: "#a855f7", purpled: "#7c3aed", purplel: "#c084fc", gold: "#facc15",
  text: "#f3e8ff", textm: "#9d7ec7", textd: "#5b3d8a", green: "#22c55e", red: "#ef4444", yellow: "#f59e0b",
};

export default function CommandCenter() {
  const [mode, setMode] = useState("student");
  const [tab, setTab] = useState("home");
  const [student, setStudent] = useState(null);
  const [onboardStep, setOnboardStep] = useState(1);
  const [onboardData, setOnboardData] = useState({});
  const [taskChecks, setTaskChecks] = useState({});
  const [students, setStudents] = useState([]);
  const [todayTask, setTodayTask] = useState("");
  const [motivation, setMotivation] = useState("");
  const [loadingTask, setLoadingTask] = useState(false);
  const [loadingMot, setLoadingMot] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ role: "ai", text: "Ayy! I'm Coach Gwado — your AI mentor. I'm here to help you with everything: brand building, sales, mixing, mindset, bookings, you name it. What are you working through right now? 🔥" }]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [openPhase, setOpenPhase] = useState(null);
  const [taskWeek, setTaskWeek] = useState(1);
  const [newStudent, setNewStudent] = useState({ name: "", role: "", goal: "", status: "" });
  const [notesSaved, setNotesSaved] = useState(false);
  const bottomRef = useRef(null);
  const chatRef = useRef(null);

  useEffect(() => {
    const s = localStorage.getItem("gcc_student");
    const c = localStorage.getItem("gcc_checks");
    const st = localStorage.getItem("gcc_students");
    if (s) setStudent(JSON.parse(s));
    if (c) setTaskChecks(JSON.parse(c));
    if (st) setStudents(JSON.parse(st));
  }, []);

  useEffect(() => {
    if (student && !todayTask) loadTodayTask();
    if (student && !motivation) loadMotivation();
  }, [student]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem("gcc_checks", JSON.stringify(taskChecks));
  }, [taskChecks]);

  useEffect(() => {
    localStorage.setItem("gcc_students", JSON.stringify(students));
  }, [students]);

  const callApi = async (messages, type, ctx) => {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, type, studentContext: ctx }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    return data.reply;
  };

  const loadTodayTask = async () => {
    if (!student) return;
    setLoadingTask(true);
    const done = Object.values(taskChecks).filter(Boolean).length;
    const week = Math.min(12, Math.ceil((done + 1) / 7));
    try {
      const reply = await callApi([{ role: "user", content: `Give ONE specific actionable task for today for a ${student.role} focused on ${student.goal} who is in Week ${week} of their 90-day plan. Level: ${student.level}. City: ${student.city}. Make it achievable in 1-2 hours.` }], "task", student);
      setTodayTask(reply);
    } catch (e) { setTodayTask("Could not load task. Check your connection."); }
    setLoadingTask(false);
  };

  const loadMotivation = async () => {
    if (!student) return;
    setLoadingMot(true);
    try {
      const reply = await callApi([{ role: "user", content: `Give a short powerful motivational message for ${student.name}, a ${student.role} focused on ${student.goal}.` }], "motivation", student);
      setMotivation(reply.replace(/^["']|["']$/g, ""));
    } catch (e) { setMotivation("You got this. Every day you show up is a win. Let's get it."); }
    setLoadingMot(false);
  };

  const completeOnboarding = () => {
    const name = document.getElementById("ob-name")?.value?.trim();
    const city = document.getElementById("ob-city")?.value?.trim();
    if (!name) { alert("Enter your name."); return; }
    const s = { ...onboardData, name, city: city || "your city" };
    setStudent(s);
    localStorage.setItem("gcc_student", JSON.stringify(s));
  };

  const sendChat = async () => {
    const text = chatInput.trim();
    if (!text || chatLoading) return;
    setChatInput("");
    const userMsg = { role: "user", content: text };
    const newHistory = [...chatHistory, userMsg];
    setChatHistory(newHistory);
    setChatMessages(prev => [...prev, { role: "user", text }]);
    setChatLoading(true);
    try {
      const reply = await callApi(newHistory, "coach", student);
      setChatHistory(prev => [...prev, { role: "assistant", content: reply }]);
      setChatMessages(prev => [...prev, { role: "ai", text: reply }]);
    } catch (e) {
      setChatMessages(prev => [...prev, { role: "ai", text: "⚠️ " + e.message }]);
    }
    setChatLoading(false);
  };

  const toggleTask = (key) => {
    setTaskChecks(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const addStudent = () => {
    const { name, role, goal, status } = newStudent;
    if (!name || !role || !goal || !status) { alert("Fill in all fields."); return; }
    setStudents(prev => [...prev, { id: Date.now(), ...newStudent, added: new Date().toLocaleDateString() }]);
    setNewStudent({ name: "", role: "", goal: "", status: "" });
  };

  const updateStudentStatus = (id, status) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const removeStudent = (id) => {
    if (!confirm("Remove this student?")) return;
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const doneTasks = Object.values(taskChecks).filter(Boolean).length;
  const progressPct = Math.min(100, Math.round((doneTasks / 84) * 100));
  const currentWeek = Math.min(12, Math.ceil((doneTasks + 1) / 7));
  const streak = Math.min(doneTasks, 7);

  const getRoadmap = () => ROADMAPS[student?.goal] || ROADMAPS["Brand Building"];
  const getPhase = (week) => {
    const map = getRoadmap();
    return map[Math.min(Math.floor((week - 1) / 2), map.length - 1)];
  };

  const formatText = (text) => {
    if (!text) return null;
    return text.split("\n").map((line, i) => {
      if (!line.trim()) return <div key={i} style={{ height: 5 }} />;
      const bold = line.replace(/\*\*(.+?)\*\*/g, "%%$1%%").split("%%");
      const rendered = bold.map((p, j) => j % 2 === 1 ? <strong key={j} style={{ color: "#e9d5ff" }}>{p}</strong> : p);
      if (line.startsWith("- ")) return <div key={i} style={{ display: "flex", gap: 6, margin: "3px 0" }}><span style={{ color: C.gold, flexShrink: 0 }}>›</span><span>{rendered}</span></div>;
      if (line.match(/^\d+\./)) return <div key={i} style={{ display: "flex", gap: 6, margin: "4px 0" }}><span style={{ color: C.purple, fontWeight: 700, flexShrink: 0 }}>{line.match(/^\d+/)[0]}.</span><span>{rendered}</span></div>;
      if (line.startsWith("**") && line.endsWith("**")) return <div key={i} style={{ fontWeight: 700, color: C.purplel, margin: "8px 0 3px" }}>{rendered}</div>;
      return <div key={i} style={{ margin: "3px 0", lineHeight: 1.65 }}>{rendered}</div>;
    });
  };

  const S = (s) => ({
    app: { display: "flex", flexDirection: "column", minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
    topbar: { background: C.surface, borderBottom: `1px solid ${C.border}`, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, position: "sticky", top: 0, zIndex: 100 },
    logo: { width: 38, height: 38, borderRadius: 11, background: "linear-gradient(135deg,#7c3aed,#facc15)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "1.1rem", color: "white", flexShrink: 0 },
    nav: { background: C.surface, borderBottom: `1px solid ${C.border}`, display: "flex", overflowX: "auto", scrollbarWidth: "none", flexShrink: 0 },
    content: { flex: 1, overflowY: "auto", padding: 16, maxWidth: 900, margin: "0 auto", width: "100%" },
    card: { background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 16, marginBottom: 12 },
    cardPurple: { background: "rgba(88,28,135,0.2)", border: `1px solid ${C.borderl}`, borderRadius: 14, padding: 16, marginBottom: 12 },
    label: { fontSize: "0.7rem", fontWeight: 700, color: C.purplel, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 10, display: "block" },
    input: { width: "100%", background: "rgba(88,28,135,0.15)", border: `1px solid ${C.borderl}`, borderRadius: 10, padding: "11px 14px", color: C.text, fontSize: "0.88rem", fontFamily: "inherit", outline: "none", marginBottom: 8, boxSizing: "border-box" },
    btnPrimary: { width: "100%", padding: "14px", borderRadius: 12, border: "none", background: "linear-gradient(90deg,#7c3aed,#a855f7)", color: "white", fontWeight: 700, fontSize: "0.9rem", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 },
    btnGhost: { padding: "8px 14px", borderRadius: 10, border: `1px solid ${C.border}`, background: "transparent", color: C.textm, fontWeight: 600, fontSize: "0.78rem", cursor: "pointer", fontFamily: "inherit" },
    checkBox: (done) => ({ width: 22, height: 22, borderRadius: 6, border: `1px solid ${done ? C.purple : C.borderl}`, background: done ? C.purple : C.surface, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.15s" }),
    progress: { height: 8, background: C.border, borderRadius: 4, overflow: "hidden", margin: "6px 0" },
    progressFill: (pct) => ({ height: "100%", borderRadius: 4, background: "linear-gradient(90deg,#7c3aed,#a855f7)", width: pct + "%", transition: "width 0.4s" }),
    statBox: { background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: 12, textAlign: "center" },
    navBtn: (active) => ({ flexShrink: 0, padding: "10px 14px", border: "none", borderBottom: active ? `2px solid ${C.purple}` : "2px solid transparent", background: "transparent", color: active ? C.purple : C.textd, fontSize: "0.68rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.4px", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }),
    modeBtn: (active) => ({ padding: "5px 12px", borderRadius: 16, border: "none", fontSize: "0.72rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", background: active ? C.purple : "transparent", color: active ? "white" : C.textm }),
    choiceBtn: (selected) => ({ padding: "14px 10px", borderRadius: 12, border: `2px solid ${selected ? C.purple : C.border}`, background: selected ? "rgba(168,85,247,0.15)" : "rgba(88,28,135,0.1)", cursor: "pointer", textAlign: "left", fontFamily: "inherit", width: "100%" }),
    badge: (color, bg, border) => ({ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 20, fontSize: "0.68rem", fontWeight: 700, color, background: bg, border: `1px solid ${border}` }),
  });

  const s = S();

  // ── ONBOARDING ──
  const renderOnboarding = () => (
    <div>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: "2.2rem", marginBottom: 8 }}>🎵</div>
        <div style={{ fontSize: "1.2rem", fontWeight: 900, marginBottom: 6 }}>Welcome to Gwado's Program</div>
        <div style={{ color: C.textm, fontSize: "0.85rem", lineHeight: 1.6 }}>Answer 4 quick questions to build your personalized 90-day plan.</div>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 20, justifyContent: "center" }}>
        {[1, 2, 3, 4].map(n => (
          <div key={n} style={{ width: 8, height: 8, borderRadius: "50%", background: n === onboardStep ? C.purple : n < onboardStep ? C.purpled : C.border }} />
        ))}
      </div>

      {onboardStep === 1 && (
        <div style={s.cardPurple}>
          <span style={s.label}>Step 1 of 4 — Who are you?</span>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
            {[{ r: "Artist", icon: "🎤", desc: "Performer, vocalist" }, { r: "Producer", icon: "🎛️", desc: "Beat maker" }, { r: "Engineer", icon: "🎚️", desc: "Mixer, mastering" }, { r: "All", icon: "🔥", desc: "I do everything" }].map(({ r, icon, desc }) => (
              <button key={r} style={s.choiceBtn(onboardData.role === r)} onClick={() => setOnboardData(p => ({ ...p, role: r }))}>
                <div style={{ fontSize: "1.4rem", marginBottom: 5 }}>{icon}</div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: "0.84rem" }}>{r}</div>
                <div style={{ color: C.textm, fontSize: "0.7rem", marginTop: 2 }}>{desc}</div>
              </button>
            ))}
          </div>
          <button style={s.btnPrimary} onClick={() => onboardData.role && setOnboardStep(2)} disabled={!onboardData.role}>Continue →</button>
        </div>
      )}

      {onboardStep === 2 && (
        <div style={s.cardPurple}>
          <span style={s.label}>Step 2 of 4 — Your main goal</span>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
            {[{ g: "Brand Building", icon: "🎨", desc: "Get known, grow audience" }, { g: "Beat & Product Sales", icon: "💰", desc: "Sell beats, services, packs" }, { g: "Consistent Bookings", icon: "📅", desc: "Get gigs and sessions" }, { g: "Streaming Milestones", icon: "📈", desc: "Hit stream milestones" }].map(({ g, icon, desc }) => (
              <button key={g} style={s.choiceBtn(onboardData.goal === g)} onClick={() => setOnboardData(p => ({ ...p, goal: g }))}>
                <div style={{ fontSize: "1.4rem", marginBottom: 5 }}>{icon}</div>
                <div style={{ color: C.text, fontWeight: 700, fontSize: "0.84rem" }}>{g}</div>
                <div style={{ color: C.textm, fontSize: "0.7rem", marginTop: 2 }}>{desc}</div>
              </button>
            ))}
          </div>
          <button style={s.btnPrimary} onClick={() => onboardData.goal && setOnboardStep(3)} disabled={!onboardData.goal}>Continue →</button>
        </div>
      )}

      {onboardStep === 3 && (
        <div style={s.cardPurple}>
          <span style={s.label}>Step 3 of 4 — Where are you now?</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
            {["Total Beginner (0-1 year)", "Some Experience (1-3 years)", "Experienced but Stuck (3+ years)"].map(lvl => (
              <button key={lvl} style={{ ...s.choiceBtn(onboardData.level === lvl), width: "100%" }} onClick={() => setOnboardData(p => ({ ...p, level: lvl }))}>
                <div style={{ color: C.text, fontWeight: 700, fontSize: "0.84rem" }}>{lvl}</div>
              </button>
            ))}
          </div>
          <button style={s.btnPrimary} onClick={() => onboardData.level && setOnboardStep(4)} disabled={!onboardData.level}>Continue →</button>
        </div>
      )}

      {onboardStep === 4 && (
        <div style={s.cardPurple}>
          <span style={s.label}>Step 4 of 4 — Last step</span>
          <input id="ob-name" type="text" placeholder="Your name or artist name" style={s.input} />
          <input id="ob-city" type="text" placeholder="Your city (e.g. Orlando, FL)" style={s.input} />
          <button style={s.btnPrimary} onClick={completeOnboarding}>🎯 Build My 90-Day Plan</button>
        </div>
      )}
    </div>
  );

  // ── STUDENT DASHBOARD ──
  const renderDashboard = () => (
    <div>
      <div style={{ ...s.cardPurple, marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 46, height: 46, borderRadius: 13, background: "linear-gradient(135deg,#7c3aed,#facc15)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "1.2rem", color: "white", flexShrink: 0 }}>
            {student.name[0].toUpperCase()}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: "1rem" }}>{student.name}</div>
            <div style={{ color: C.textm, fontSize: "0.75rem" }}>{student.role} · {student.goal}</div>
          </div>
          <span style={s.badge(C.purple, "rgba(168,85,247,0.15)", "rgba(168,85,247,0.25)")}>{student.goal}</span>
        </div>
        <div style={{ marginTop: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: C.textm, marginBottom: 4 }}>
            <span>90-Day Progress</span><span>{progressPct}%</span>
          </div>
          <div style={s.progress}><div style={s.progressFill(progressPct)} /></div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 12 }}>
        {[["Week", currentWeek, C.text], ["Tasks Done", doneTasks, C.green], [`${streak}🔥`, "Streak", C.gold]].map(([label, val, color], i) => (
          <div key={i} style={s.statBox}>
            <div style={{ fontSize: "1.5rem", fontWeight: 800, color: i === 2 ? C.gold : color }}>{i === 2 ? label : val}</div>
            <div style={{ fontSize: "0.68rem", color: C.textm, marginTop: 2 }}>{i === 2 ? val : label}</div>
          </div>
        ))}
      </div>

      <div style={s.card}>
        <span style={s.label}>Today's Focus</span>
        <div style={{ fontSize: "0.85rem", color: C.textm, lineHeight: 1.7 }}>
          {loadingTask ? <span><span style={{ display: "inline-block", width: 12, height: 12, border: `2px solid ${C.border}`, borderTopColor: C.purple, borderRadius: "50%", animation: "spin 0.7s linear infinite", verticalAlign: -2, marginRight: 6 }} />Generating your task...</span> : formatText(todayTask)}
        </div>
        <button style={{ ...s.btnGhost, marginTop: 10, width: "100%", textAlign: "center" }} onClick={loadTodayTask}>↻ New Task</button>
      </div>

      <div style={{ ...s.card, background: "linear-gradient(135deg,rgba(124,58,237,0.2),rgba(250,204,21,0.05))", border: `1px solid ${C.borderl}` }}>
        <span style={{ ...s.label, color: C.gold }}>Coach Gwado Says</span>
        <div style={{ fontSize: "0.88rem", lineHeight: 1.7, fontStyle: "italic" }}>
          {loadingMot ? "Loading..." : `"${motivation}"`}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {[["🗺️ My Roadmap", "roadmap"], ["✅ My Tasks", "tasks"], ["🎤 Ask Coach", "coach"], ["🔗 Resources", "resources"]].map(([label, t]) => (
          <button key={t} style={s.btnGhost} onClick={() => setTab(t)}>{label}</button>
        ))}
      </div>
    </div>
  );

  // ── ROADMAP ──
  const renderRoadmap = () => {
    const map = getRoadmap();
    return (
      <div>
        <div style={{ ...s.cardPurple, marginBottom: 14 }}>
          <div style={{ fontSize: "0.78rem", color: C.textm, lineHeight: 1.6 }}>
            Your 90-day roadmap for <strong style={{ color: C.purplel }}>{student?.goal}</strong> as a <strong style={{ color: C.purplel }}>{student?.role}</strong>. Tap each phase to expand.
          </div>
        </div>
        {map.map((phase, i) => (
          <div key={i} style={{ ...s.card, padding: 0, overflow: "hidden", marginBottom: 8 }}>
            <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setOpenPhase(openPhase === i ? null : i)}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: C.purpled, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.78rem", fontWeight: 800, color: "white", flexShrink: 0 }}>{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>Week {phase.week}: {phase.title}</div>
                <div style={{ fontSize: "0.7rem", color: C.textm, marginTop: 2 }}>{phase.tasks.length} tasks</div>
              </div>
              <span style={{ color: C.textd, fontSize: "1.1rem" }}>{openPhase === i ? "⌄" : "›"}</span>
            </div>
            {openPhase === i && (
              <div style={{ padding: "0 14px 12px" }}>
                {phase.tasks.map((task, ti) => (
                  <div key={ti} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 0", borderBottom: ti < phase.tasks.length - 1 ? `1px solid ${C.border}` : "none", fontSize: "0.82rem", color: C.textm }}>
                    ✦ {task}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  // ── TASKS ──
  const renderTasks = () => {
    const phase = getPhase(taskWeek);
    const phaseIdx = Math.min(Math.floor((taskWeek - 1) / 2), getRoadmap().length - 1);
    return (
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <span style={{ ...s.label, marginBottom: 0 }}>Weekly Tasks</span>
          <select value={taskWeek} onChange={e => setTaskWeek(Number(e.target.value))} style={{ ...s.input, width: "auto", marginBottom: 0, fontSize: "0.78rem", padding: "6px 10px" }}>
            {Array.from({ length: 12 }, (_, i) => <option key={i + 1} value={i + 1}>Week {i + 1}</option>)}
          </select>
        </div>
        <div style={{ ...s.cardPurple, marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: "0.9rem", marginBottom: 3 }}>{phase.title}</div>
          <div style={{ fontSize: "0.75rem", color: C.textm }}>Week {phase.week} · {student?.goal}</div>
        </div>
        <div style={s.card}>
          {phase.tasks.map((task, ti) => {
            const key = `${student?.goal}_${phaseIdx}_${ti}`;
            const done = taskChecks[key];
            return (
              <div key={ti} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 0", borderBottom: ti < phase.tasks.length - 1 ? `1px solid ${C.border}` : "none" }}>
                <div style={s.checkBox(done)} onClick={() => toggleTask(key)} role="checkbox" aria-checked={done} aria-label={task}>
                  {done && <span style={{ color: "white", fontSize: 13 }}>✓</span>}
                </div>
                <div style={{ fontSize: "0.84rem", color: done ? C.textd : C.text, textDecoration: done ? "line-through" : "none", lineHeight: 1.5 }}>{task}</div>
              </div>
            );
          })}
        </div>
        <button style={s.btnGhost} onClick={() => setTab("coach")} style={{ ...s.btnGhost, width: "100%", textAlign: "center", marginTop: 4 }}>🎤 Ask Coach Gwado about these tasks</button>
      </div>
    );
  };

  // ── COACH CHAT ──
  const renderCoach = () => (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 160px)" }}>
      <div ref={chatRef} style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 14, WebkitOverflowScrolling: "touch" }}>
        {chatMessages.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 8, justifyContent: m.role === "user" ? "flex-end" : "flex-start", alignItems: "flex-end" }}>
            {m.role === "ai" && (
              <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#7c3aed,#facc15)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "0.75rem", color: "white", flexShrink: 0 }}>G</div>
            )}
            <div style={{ maxWidth: "80%", padding: "12px 15px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: m.role === "user" ? "linear-gradient(135deg,#7c3aed,#a855f7)" : "rgba(88,28,135,0.25)", border: m.role === "user" ? "none" : `1px solid ${C.border}`, fontSize: "0.875rem", lineHeight: 1.65, color: C.text, wordBreak: "break-word" }}>
              {m.role === "ai" ? formatText(m.text) : m.text}
            </div>
          </div>
        ))}
        {chatLoading && (
          <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#7c3aed,#facc15)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "0.75rem", color: "white", flexShrink: 0 }}>G</div>
            <div style={{ padding: "12px 16px", background: "rgba(88,28,135,0.25)", border: `1px solid ${C.border}`, borderRadius: "16px 16px 16px 4px", display: "flex", gap: 5, alignItems: "center" }}>
              {[0, 1, 2].map(j => <div key={j} style={{ width: 7, height: 7, borderRadius: "50%", background: C.purple, animation: "pulse 1.2s ease-in-out infinite", animationDelay: `${j * 0.2}s` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div style={{ padding: "10px 14px", paddingBottom: "max(10px, env(safe-area-inset-bottom))", borderTop: `1px solid ${C.border}`, background: "rgba(8,0,15,0.98)", display: "flex", gap: 8, alignItems: "flex-end" }}>
        <textarea value={chatInput} onChange={e => { setChatInput(e.target.value); e.target.style.height = "auto"; e.target.style.height = Math.min(e.target.scrollHeight, 100) + "px"; }} onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChat(); } }} placeholder="Ask Coach Gwado anything..." rows={1} style={{ flex: 1, background: "rgba(88,28,135,0.18)", border: `1px solid ${C.borderl}`, borderRadius: 20, padding: "10px 16px", color: C.text, fontSize: 16, resize: "none", outline: "none", fontFamily: "inherit", lineHeight: 1.5, maxHeight: 100, overflowY: "auto", boxSizing: "border-box" }} />
        <button onClick={sendChat} disabled={chatLoading || !chatInput.trim()} style={{ width: 40, height: 40, borderRadius: "50%", background: chatLoading || !chatInput.trim() ? C.surface : "linear-gradient(135deg,#7c3aed,#a855f7)", border: "none", color: "white", fontSize: "1.1rem", cursor: chatLoading || !chatInput.trim() ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>↑</button>
      </div>
    </div>
  );

  // ── RESOURCES ──
  const renderResources = () => (
    <div>
      <span style={s.label}>Essential Resources</span>
      {RESOURCES.map(({ cat, color, items }) => (
        <div key={cat} style={{ ...s.card, marginBottom: 10 }}>
          <div style={{ fontSize: "0.72rem", fontWeight: 700, color, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>{cat}</div>
          {items.map(([name, url]) => (
            <a key={name} href={`https://${url}`} target="_blank" rel="noopener noreferrer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: `1px solid ${C.border}`, textDecoration: "none" }}>
              <span style={{ color: C.text, fontWeight: 600, fontSize: "0.84rem" }}>{name}</span>
              <span style={{ color: C.purple, fontSize: "0.72rem" }}>{url} →</span>
            </a>
          ))}
        </div>
      ))}
    </div>
  );

  // ── COACH DASHBOARD ──
  const renderCoachDash = () => {
    const statusBadge = { "on-track": { label: "✅ On Track", color: C.green, bg: "rgba(34,197,94,0.15)", border: "rgba(34,197,94,0.25)" }, "needs-help": { label: "⚠️ Needs Help", color: C.yellow, bg: "rgba(245,158,11,0.15)", border: "rgba(245,158,11,0.25)" }, "stuck": { label: "🚨 Stuck", color: C.red, bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.2)" } };
    return (
      <div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 14 }}>
          {[["Total", students.length, C.text], ["On Track", students.filter(s => s.status === "on-track").length, C.green], ["Need Help", students.filter(s => s.status === "needs-help").length, C.yellow], ["Stuck", students.filter(s => s.status === "stuck").length, C.red]].map(([label, val, color]) => (
            <div key={label} style={s.statBox}><div style={{ fontSize: "1.5rem", fontWeight: 800, color }}>{val}</div><div style={{ fontSize: "0.65rem", color: C.textm, marginTop: 2 }}>{label}</div></div>
          ))}
        </div>

        <span style={s.label}>Add a Student</span>
        <div style={s.card}>
          <input type="text" placeholder="Student name" value={newStudent.name} onChange={e => setNewStudent(p => ({ ...p, name: e.target.value }))} style={s.input} />
          <select value={newStudent.role} onChange={e => setNewStudent(p => ({ ...p, role: e.target.value }))} style={s.input}>
            <option value="">Role...</option>
            {["Artist", "Producer", "Engineer", "All"].map(r => <option key={r}>{r}</option>)}
          </select>
          <select value={newStudent.goal} onChange={e => setNewStudent(p => ({ ...p, goal: e.target.value }))} style={s.input}>
            <option value="">Goal...</option>
            {["Brand Building", "Beat & Product Sales", "Consistent Bookings", "Streaming Milestones"].map(g => <option key={g}>{g}</option>)}
          </select>
          <select value={newStudent.status} onChange={e => setNewStudent(p => ({ ...p, status: e.target.value }))} style={s.input}>
            <option value="">Status...</option>
            <option value="on-track">✅ On Track</option>
            <option value="needs-help">⚠️ Needs Help</option>
            <option value="stuck">🚨 Stuck</option>
          </select>
          <button style={s.btnPrimary} onClick={addStudent}>+ Add Student</button>
        </div>

        <span style={s.label}>All Students ({students.length})</span>
        {students.length === 0 && <div style={{ textAlign: "center", padding: 30, color: C.textm, fontSize: "0.85rem" }}>No students yet. Add your first student above.</div>}
        {students.map(st => {
          const badge = statusBadge[st.status] || statusBadge["on-track"];
          return (
            <div key={st.id} style={{ ...s.card, borderLeft: `3px solid ${badge.color}`, marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#7c3aed,#facc15)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "1rem", color: "white", flexShrink: 0 }}>{st.name[0].toUpperCase()}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{st.name}</div>
                  <div style={{ fontSize: "0.72rem", color: C.textm }}>{st.role} · {st.goal}</div>
                </div>
                <span style={s.badge(badge.color, badge.bg, badge.border)}>{badge.label}</span>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                <button onClick={() => updateStudentStatus(st.id, "on-track")} style={{ ...s.btnGhost, fontSize: "0.72rem", padding: "5px 10px", color: C.green, borderColor: "rgba(34,197,94,0.3)" }}>✅ On Track</button>
                <button onClick={() => updateStudentStatus(st.id, "needs-help")} style={{ ...s.btnGhost, fontSize: "0.72rem", padding: "5px 10px", color: C.yellow, borderColor: "rgba(245,158,11,0.3)" }}>⚠️ Help</button>
                <button onClick={() => updateStudentStatus(st.id, "stuck")} style={{ ...s.btnGhost, fontSize: "0.72rem", padding: "5px 10px", color: C.red, borderColor: "rgba(239,68,68,0.2)" }}>🚨 Stuck</button>
                <button onClick={() => removeStudent(st.id)} style={{ ...s.btnGhost, fontSize: "0.72rem", padding: "5px 10px", marginLeft: "auto" }}>Remove</button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const studentTabs = [["home", "🏠 Home"], ["roadmap", "🗺️ Roadmap"], ["tasks", "✅ Tasks"], ["coach", "🎤 Coach"], ["resources", "🔗 Resources"]];

  return (
    <>
      <Head>
        <title>Gwado's Command Center</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <meta name="theme-color" content="#08000f" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </Head>

      <div style={s.app}>
        <div style={s.topbar}>
          <div style={s.logo}>G</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: "0.92rem" }}>Gwado's Command Center</div>
            <div style={{ fontSize: "0.68rem", color: C.textm }}>{mode === "gwado" ? "Coach Dashboard" : "Music Mentorship Program"}</div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", background: C.card, borderRadius: 20, padding: 3, gap: 2 }}>
            <button style={s.modeBtn(mode === "student")} onClick={() => { setMode("student"); setTab("home"); }}>Student</button>
            <button style={s.modeBtn(mode === "gwado")} onClick={() => { setMode("gwado"); setTab("coach-dash"); }}>Coach</button>
          </div>
        </div>

        <div style={s.nav}>
          {mode === "student"
            ? studentTabs.map(([t, label]) => <button key={t} style={s.navBtn(tab === t)} onClick={() => setTab(t)}>{label}</button>)
            : <button style={s.navBtn(true)}>👥 Students</button>
          }
        </div>

        <div style={s.content}>
          {mode === "gwado" ? renderCoachDash() : (
            <>
              {tab === "home" && (!student ? renderOnboarding() : renderDashboard())}
              {tab === "roadmap" && (student ? renderRoadmap() : <div style={{ textAlign: "center", padding: 30, color: C.textm }}>Complete onboarding first.</div>)}
              {tab === "tasks" && (student ? renderTasks() : <div style={{ textAlign: "center", padding: 30, color: C.textm }}>Complete onboarding first.</div>)}
              {tab === "coach" && renderCoach()}
              {tab === "resources" && renderResources()}
            </>
          )}
        </div>
      </div>

      <style>{`
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; background: #08000f; overscroll-behavior: none; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:0.3;transform:scale(0.8)} 50%{opacity:1;transform:scale(1)} }
        ::-webkit-scrollbar { display: none; }
        input::placeholder, textarea::placeholder { color: #5b3d8a; }
        select option { background: #1a0035; }
        a { -webkit-tap-highlight-color: transparent; }
      `}</style>
    </>
  );
}
