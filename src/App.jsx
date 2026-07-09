import React, { useMemo, useState } from "react";
import {
  Search, MapPin, ShieldCheck, CheckCircle2, Home, MessageCircle, SlidersHorizontal,
  Sparkles, ArrowRight, ArrowLeft, X, UtensilsCrossed, Wallet, Users,
  Cigarette, PawPrint, Briefcase, GraduationCap, Send, Star, Building2, Camera,
  LogIn, UserPlus, PlusCircle
} from "lucide-react";

const T = {
  brand: "#0f2747",
  brand2: "#1d4ed8",
  accent: "#14b8a6",
  warm: "#f59e0b",
  card: "#ffffff",
  soft: "#f7fafc",
  border: "#dbe7f3",
  shadow: "0 18px 40px rgba(15,39,71,0.10)",
  shadowSm: "0 10px 24px rgba(15,39,71,0.08)",
  ink: "#17263F", bg: "#E9EEE7", card: "#F6F7F3", marigold: "#E2A03B", marigoldDeep: "#C7841F",
  teal: "#2E6B63", tealDeep: "#204E48", plum: "#7A3B4E", line: "#D3D6C9", muted: "#5B6B63",
};
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
.font-display{font-family:'Space Grotesk',sans-serif;}.font-body{font-family:'Inter',sans-serif;}`;

const HUBS = {
  Bengaluru: ["Koramangala", "Whitefield", "HSR Layout"],
  Hyderabad: ["HITEC City", "Gachibowli", "Madhapur"],
  Pune: ["Hinjewadi", "Baner", "Viman Nagar"],
};

const QUIZ = [
  { key: "annualIncome", label: "Annual income", type: "select", options: ["< ₹6L", "₹6L - ₹12L", "₹12L - ₹20L", "₹20L+"] },
  { key: "sleep", label: "Sleep schedule", type: "select", options: ["Early bird", "Night owl"] },
  { key: "clean", label: "Shared-space cleanliness", type: "select", options: ["Very tidy", "Reasonably tidy", "Relaxed"] },
  { key: "smoking", label: "Smoking", type: "select", options: ["No", "Socially", "Regularly"] },
  { key: "drinking", label: "Drinking", type: "select", options: ["No", "Socially", "Frequently"] },
  { key: "food", label: "Food preference", type: "select", options: ["Vegetarian", "Eggetarian", "Non-vegetarian"] },
  { key: "mealStyle", label: "Meal style", type: "select", options: ["Mostly cook at home", "Mix of cooking and ordering out", "Mostly order out"] },
  { key: "guests", label: "Guests at home", type: "select", options: ["Rarely", "Sometimes", "Frequently"] },
  { key: "pets", label: "Pets", type: "select", options: ["No pets please", "Okay with pets", "Have a pet"] },
  { key: "workMode", label: "Work mode", type: "select", options: ["Mostly office", "Hybrid", "Mostly remote"] },
];

const LISTINGS = [
  {
    id: 1, title: "2BHK in Gachibowli – looking for 1 flatmate", city: "Hyderabad", hub: "Gachibowli",
    occupant: "Ananya R.", age: 25, gender: "Female", occ: "Working Professional", org: "Microsoft",
    moveIn: "1 Aug", verified: ["ID", "Employer"], base: 92,
    bio: "Product manager who likes a quiet flat on weekdays and cooking on Sundays.",
    annualIncome: "₹12L - ₹20L", smoking: "No", drinking: "Socially", food: "Vegetarian", mealStyle: "Mostly cook at home",
    clean: "Very tidy", sleep: "Early bird", pets: "Okay with pets",
    propertyType: "2BHK Apartment", photos: ["Living room", "Bedroom", "Kitchen", "Balcony"],
    costs: { rentTotal: 28000, rentPerHead: 14000, maintenanceTotal: 4000, maintenancePerHead: 2000, cookTotal: 5000, cookPerHead: 2500 }
  },
  {
    id: 2, title: "3BHK in Whitefield – 1 room vacant", city: "Bengaluru", hub: "Whitefield",
    occupant: "Kiran M.", age: 27, gender: "Male", occ: "Working Professional", org: "Deloitte",
    moveIn: "15 Jul", verified: ["ID", "Employer", "Reference"], base: 88,
    bio: "Consultant, travel a lot for work. Need a flatmate who values privacy and shared responsibility.",
    annualIncome: "₹20L+", smoking: "Socially", drinking: "Socially", food: "Eggetarian", mealStyle: "Mix of cooking and ordering out",
    clean: "Reasonably tidy", sleep: "Night owl", pets: "No preference",
    propertyType: "3BHK Gated Community Flat", photos: ["Exterior", "Hall", "Bedroom", "Gym/Clubhouse"],
    costs: { rentTotal: 54000, rentPerHead: 18000, maintenanceTotal: 6000, maintenancePerHead: 2000, cookTotal: 7500, cookPerHead: 2500 }
  },
  {
    id: 3, title: "2BHK in Madhapur – student-friendly setup", city: "Hyderabad", hub: "Madhapur",
    occupant: "Sneha P.", age: 22, gender: "Female", occ: "Student", org: "IIIT Hyderabad",
    moveIn: "1 Sep", verified: ["ID"], base: 81,
    bio: "Final-year CS student, mostly at the lab. Prefer a calm, study-friendly home.",
    annualIncome: "< ₹6L", smoking: "No", drinking: "No", food: "Vegetarian", mealStyle: "Mostly order out",
    clean: "Very tidy", sleep: "Night owl", pets: "No pets please",
    propertyType: "2BHK Apartment", photos: ["Room", "Study corner", "Kitchen"],
    costs: { rentTotal: 18000, rentPerHead: 9000, maintenanceTotal: 3000, maintenancePerHead: 1500, cookTotal: 0, cookPerHead: 0 }
  }
];

const scoreFor = (listing, quiz) => {
  if (!quiz) return listing.base;
  let score = listing.base;
  const keys = ["annualIncome", "sleep", "clean", "smoking", "drinking", "food", "mealStyle", "pets"];
  keys.forEach((k) => { if (quiz[k] && listing[k] === quiz[k]) score += 2; });
  return Math.min(99, score);
};

const money = (n) => `₹${n.toLocaleString("en-IN")}`;

function Chip({ children }) {
  return <span className="px-2.5 py-1 rounded-full text-xs border text-slate-900" style={{ borderColor: T.line, color: T.ink }}>{children}</span>;
}
function Card({ children, className = "" }) {
  return <div className={`rounded-3xl border shadow-sm ${className}`} style={{ background: T.card, borderColor: T.line }}>{children}</div>;
}
function Button({ children, onClick, variant = "primary", className = "", type="button" }) {
  const style = variant === "primary" ? { background: T.ink, color: "white" } : { background: "white", color: T.ink, border: `1px solid ${T.line}` };
  return <button type={type} onClick={onClick} className={`px-4 py-2.5 rounded-3xl font-medium ${className}`} style={style}>{children}</button>;
}

function Landing({ go }) {
  return (
    <div className="w-screen px-5 py-10"><div className="mx-auto w-full max-w-[1500px]">
      <div className="flex items-center justify-between mb-8">
        <div className="text-3xl font-display font-bold" style={{ color: T.ink }}>VibeBuddy</div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => go("login")}><LogIn size={16} className="inline mr-2" />Login</Button>
          <Button onClick={() => go("register")}><UserPlus size={16} className="inline mr-2" />Register</Button>
        </div>
      </div>
      <Card className="p-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={{ background: "#fff", boxShadow: T.shadowSm, border: "1px solid #e5eef6" }}>
              <Sparkles size={14} /> Brokerage-free, compatibility-first flatmate matching
            </div>
            <h1 className="font-display text-5xl font-bold leading-tight mb-4" style={{ color: T.ink }}>Find the right flatmate or post a vacancy — in one place.</h1>
            <p className="text-lg mb-6" style={{ color: T.muted }}>
              VibeBuddy helps you discover compatible flatmates through a lifestyle-based registration quiz and browse detailed property listings with rent, maintenance and cook costs.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => go("register")}><Search size={16} className="inline mr-2" />Find a compatible flatmate</Button>
              <Button variant="secondary" onClick={() => go("post")}><PlusCircle size={16} className="inline mr-2" />Post a vacancy</Button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Compatibility-first onboarding", "Detailed cost split", "Property photo gallery", "Verified flatmate profiles"].map((x) => (
              <Card key={x} className="p-5">
                <div className="font-semibold mb-2" style={{ color: T.ink }}>{x}</div>
                <div className="text-sm placeholder:text-slate-600" style={{ color: T.muted }}>Built for students and working professionals who want fewer surprises after move-in.</div>
              </Card>
            ))}
          </div>
        </div>
      </Card>
    </div></div>
  );
}

function AuthPage({ mode, go, onLogin, onRegister }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "", city: "Hyderabad" });
  return (
    <div className="w-screen px-5 py-10"><div className="mx-auto w-full max-w-[1500px]">
      <Button variant="secondary" onClick={() => go("landing")} className="mb-4"><ArrowLeft size={14} className="inline mr-1" />Back</Button>
      <Card className="p-8">
        <h2 className="font-display text-3xl font-bold mb-2" style={{ color: T.ink }}>{isRegister ? "Create your VibeBuddy account" : "Welcome back to VibeBuddy"}</h2>
        <p className="mb-6" style={{ color: T.muted }}>{isRegister ? "Registration includes a compatibility test for better flatmate matching." : "Login to continue browsing matches or manage your vacancy posts."}</p>
        <div className="grid gap-4">
          {isRegister && <input className="px-4 py-3 rounded-3xl border bg-white placeholder:text-slate-600 text-slate-900 border-slate-300" style={{ borderColor: T.line }} placeholder="Full name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />}
          <input className="px-4 py-3 rounded-3xl border bg-white placeholder:text-slate-600 text-slate-900 border-slate-300" style={{ borderColor: T.line }} placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <input type="password" className="px-4 py-3 rounded-3xl border bg-white placeholder:text-slate-600 text-slate-900 border-slate-300" style={{ borderColor: T.line }} placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          {isRegister && (
            <select className="px-4 py-3 rounded-3xl border bg-white appearance-none text-slate-900 placeholder:text-slate-600 border-slate-300" style={{ borderColor: T.line }} value={form.city} onChange={e=>setForm({...form,city:e.target.value})}>
              {Object.keys(HUBS).map(c => <option className="bg-white text-slate-900" key={c}>{c}</option>)}
            </select>
          )}
        </div>
        <div className="mt-6 flex gap-3">
          {isRegister ? <Button onClick={() => onRegister(form)}>Continue to compatibility test <ArrowRight size={16} className="inline ml-1" /></Button>
                      : <Button onClick={() => onLogin(form)}>Login</Button>}
          <Button variant="secondary" onClick={() => go(isRegister ? "login" : "register")}>{isRegister ? "Already have an account?" : "Create new account"}</Button>
        </div>
      </Card>
    </div></div>
  );
}

function Quiz({ go, onFinish }) {
  const [answers, setAnswers] = useState(Object.fromEntries(QUIZ.map(q => [q.key, q.options[0]])));
  return (
    <div className="w-screen px-5 py-8">
      <Button variant="secondary" onClick={() => go("register")} className="mb-4"><ArrowLeft size={14} className="inline mr-1" />Back</Button>
      <Card className="p-8">
        <h2 className="font-display text-3xl font-bold mb-2" style={{ color: T.ink }}>Compatibility test</h2>
        <p className="mb-6" style={{ color: T.muted }}>This test is shown only while registering a new user. It helps VibeBuddy surface flatmates with compatible budgets, routines and lifestyle preferences.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {QUIZ.map(q => (
            <div key={q.key}>
              <label className="text-sm font-medium block mb-2" style={{ color: T.ink }}>{q.label}</label>
              <select className="w-full px-4 py-3 rounded-3xl border bg-white appearance-none text-slate-900 placeholder:text-slate-600 border-slate-300" style={{ borderColor: T.line }} value={answers[q.key]} onChange={e=>setAnswers({...answers,[q.key]:e.target.value})}>
                {q.options.map(o => <option className="bg-white text-slate-900" key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <Button onClick={() => onFinish(answers)}>See compatible flatmates <ArrowRight size={16} className="inline ml-1" /></Button>
        </div>
      </Card>
    </div>
  );
}

function Browse({ listings, quiz, openListing, go }) {
  const [city, setCity] = useState("All");
  const filtered = useMemo(() => city === "All" ? listings : listings.filter(l => l.city === city), [city, listings]);
  return (
    <div className="w-screen px-5 py-8">
      <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
        <div>
          <h2 className="font-display text-3xl font-bold" style={{ color: T.ink }}>Compatible flatmates</h2>
          <p style={{ color: T.muted }}>Browse verified users and listings with property photos and detailed cost split.</p>
        </div>
        <div className="flex gap-3">
          <select className="px-4 py-3 rounded-3xl border bg-white appearance-none text-slate-900 placeholder:text-slate-600 border-slate-300" style={{ borderColor: T.line }} value={city} onChange={e=>setCity(e.target.value)}>
            <option className="bg-white text-slate-900">All</option>{Object.keys(HUBS).map(c => <option className="bg-white text-slate-900" key={c}>{c}</option>)}
          </select>
          <Button variant="secondary" onClick={() => go("post")}><PlusCircle size={16} className="inline mr-1" />Post vacancy</Button>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        {filtered.map(l => {
          const score = scoreFor(l, quiz);
          return (
            <Card key={l.id} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xl font-semibold" style={{ color: T.ink }}>{l.title}</div>
                  <div className="text-sm mt-1" style={{ color: T.muted }}>{l.city} • {l.hub} • {l.propertyType}</div>
                </div>
                <div className="px-3 py-2 rounded-3xl text-sm font-semibold" style={{ background: "#fff", color: T.tealDeep }}>{score}% match</div>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2">
                {l.photos.map(p => <div key={p} className="rounded-3xl h-20 flex items-center justify-center text-xs border text-slate-900" style={{ background: "#fff", borderColor: T.line, color: T.muted }}><Camera size={14} className="mr-1" />{p}</div>)}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Chip>{l.occupant}, {l.age}</Chip><Chip>{l.occ}</Chip><Chip>{l.org}</Chip><Chip>{l.food}</Chip>
              </div>
              <p className="mt-4 text-sm placeholder:text-slate-600" style={{ color: T.muted }}>{l.bio}</p>
              <div className="mt-4 grid grid-cols-3 gap-3 text-sm placeholder:text-slate-600">
                <div className="rounded-3xl p-4 shadow-sm" style={{ background: "#fff", color: T.ink, boxShadow: T.shadowSm, border: "1px solid #e5eef6" }}><div style={{ color: T.ink }}>Rent / head</div><div className="font-semibold" style={{ color: T.ink }}>{money(l.costs.rentPerHead)}</div></div>
                <div className="rounded-3xl p-4 shadow-sm" style={{ background: "#fff", color: T.ink, boxShadow: T.shadowSm, border: "1px solid #e5eef6" }}><div style={{ color: T.ink }}>Maintenance / head</div><div className="font-semibold" style={{ color: T.ink }}>{money(l.costs.maintenancePerHead)}</div></div>
                <div className="rounded-3xl p-4 shadow-sm" style={{ background: "#fff", color: T.ink, boxShadow: T.shadowSm, border: "1px solid #e5eef6" }}><div style={{ color: T.ink }}>Cook / head</div><div className="font-semibold" style={{ color: T.ink }}>{money(l.costs.cookPerHead)}</div></div>
              </div>
              <div className="mt-4 flex justify-end"><Button onClick={() => openListing(l)}>View details</Button></div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function Detail({ listing, go }) {
  if (!listing) return null;
  const total = listing.costs;
  return (
    <div className="w-screen px-5 py-8">
      <Button variant="secondary" onClick={() => go("browse")} className="mb-4"><ArrowLeft size={14} className="inline mr-1" />Back to results</Button>
      <Card className="p-6 w-full">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h2 className="font-display text-3xl font-bold" style={{ color: T.ink }}>{listing.title}</h2>
            <div className="mt-2" style={{ color: T.muted }}>{listing.city} • {listing.hub} • {listing.moveIn}</div>
          </div>
          <div className="flex flex-wrap gap-2">{listing.verified.map(v => <Chip key={v}>Verified {v}</Chip>)}</div>
        </div>
        <div className="grid md:grid-cols-4 gap-3 mt-6">
          {listing.photos.map(p => <div key={p} className="rounded-3xl h-28 flex items-center justify-center text-sm border text-slate-900" style={{ background: "#fff", borderColor: T.line, color: T.muted }}><Camera size={16} className="mr-2" />{p}</div>)}
        </div>
        <div className="grid md:grid-cols-2 gap-6 w-full mt-6">
          <div>
            <h3 className="font-semibold text-lg mb-3" style={{ color: T.ink }}>Flatmate profile</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              <Chip>{listing.occupant}, {listing.age}</Chip><Chip>{listing.occ}</Chip><Chip>{listing.org}</Chip><Chip>{listing.annualIncome}</Chip>
            </div>
            <p style={{ color: T.ink }}>{listing.bio}</p>
            <div className="grid grid-cols-2 gap-3 mt-4 text-sm placeholder:text-slate-600">
              {["food","mealStyle","smoking","drinking","sleep","clean","pets"].map(k => (
                <div key={k} className="rounded-3xl p-4 shadow-sm" style={{ background: "#fff", color: T.ink, boxShadow: T.shadowSm, border: "1px solid #e5eef6" }}>
                  <div className="capitalize" style={{ color: T.ink }}>{k}</div>
                  <div className="font-medium" style={{ color: T.ink }}>{listing[k]}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-3" style={{ color: T.ink }}>Cost breakdown</h3>
            <div className="overflow-hidden rounded-3xl border text-slate-900" style={{ borderColor: T.line }}>
              <table className="w-full text-sm placeholder:text-slate-600">
                <thead style={{ background: "#fff", color: T.ink, boxShadow: T.shadowSm, border: "1px solid #e5eef6" }}>
                  <tr><th className="text-left p-3 text-slate-900">Cost head</th><th className="text-left p-3 text-slate-900">Total</th><th className="text-left p-3 text-slate-900">Per head</th></tr>
                </thead>
                <tbody style={{ color: T.ink }}>
                  <tr><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>Rent</td><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>{money(total.rentTotal)}</td><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>{money(total.rentPerHead)}</td></tr>
                  <tr><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>Maintenance</td><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>{money(total.maintenanceTotal)}</td><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>{money(total.maintenancePerHead)}</td></tr>
                  <tr><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>Cook</td><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>{money(total.cookTotal)}</td><td className="p-3 border-t text-slate-900" style={{ borderColor: T.line }}>{money(total.cookPerHead)}</td></tr>
                </tbody>
              </table>
            </div>
            <div className="mt-5 flex gap-3">
              <Button>Request to connect</Button>
              <Button variant="secondary" onClick={() => go("post")}>Post your own vacancy</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function PostVacancy({ go }) {
  return (
    <div className="w-screen px-5 py-8">
      <Button variant="secondary" onClick={() => go("landing")} className="mb-4"><ArrowLeft size={14} className="inline mr-1" />Back</Button>
      <Card className="p-8">
        <h2 className="font-display text-3xl font-bold mb-2" style={{ color: T.ink }}>Post a vacancy</h2>
        <p className="mb-6" style={{ color: T.muted }}>List your room or flat with detailed pricing and property photos so compatible flatmates can discover it.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {["Property title", "City", "Locality", "Total rent", "Rent per head", "Maintenance total", "Maintenance per head", "Cook total", "Cook per head", "Move-in date"].map(f => (
            <input key={f} className="px-4 py-3 rounded-3xl border bg-white placeholder:text-slate-600 text-slate-900 border-slate-300" style={{ borderColor: T.line }} placeholder={f} />
          ))}
          <textarea className="md:col-span-2 px-4 py-3 rounded-3xl border bg-white min-h-28 text-slate-900 placeholder:text-slate-600 border-slate-300" style={{ borderColor: T.line }} placeholder="Property description, house rules, amenities, ideal flatmate..." />
        </div>
        <div className="mt-4 rounded-3xl border border-dashed p-5 text-sm placeholder:text-slate-600" style={{ borderColor: T.line, color: T.muted }}>
          Upload property photos here (living room, bedroom, kitchen, washroom, exterior).
        </div>
        <div className="mt-6 flex justify-end"><Button>Publish vacancy</Button></div>
      </Card>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("landing");
  const [quiz, setQuiz] = useState(null);
  const [listings] = useState(LISTINGS);
  const [selected, setSelected] = useState(null);

  const go = (s) => { setScreen(s); window.scrollTo?.(0, 0); };
  return (
    <div className="min-h-screen w-screen font-body overflow-x-hidden" style={{ background: "linear-gradient(180deg, #f6fbff 0%, #eef6f5 100%)" }}>
      <style>{FONTS}</style>
      {screen === "landing" && <Landing go={go} />}
      {screen === "login" && <AuthPage mode="login" go={go} onLogin={() => go("browse")} />}
      {screen === "register" && <AuthPage mode="register" go={go} onRegister={() => go("quiz")} />}
      {screen === "quiz" && <Quiz go={go} onFinish={(a) => { setQuiz(a); go("browse"); }} />}
      {screen === "browse" && <Browse listings={listings} quiz={quiz} openListing={(l) => { setSelected(l); go("detail"); }} go={go} />}
      {screen === "detail" && <Detail listing={selected} go={go} />}
      {screen === "post" && <PostVacancy go={go} />}
    </div>
  );
}
