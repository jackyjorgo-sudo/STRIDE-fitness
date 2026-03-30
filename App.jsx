import { useState, useEffect, useRef } from “react”;

const TABS = [“Dashboard”, “Workouts”, “Nutrition”, “AI Coach”];

// Workout plans keyed by goal, then level
const workoutPlans = {
weightloss: {
beginner: [
{ name: “Jumping Jacks”, sets: 3, reps: “30s”, muscle: “Full Body”, emoji: “⭐” },
{ name: “Bodyweight Squats”, sets: 3, reps: 15, muscle: “Legs”, emoji: “🦵” },
{ name: “Walking Lunges”, sets: 3, reps: 12, muscle: “Legs”, emoji: “🚶” },
{ name: “Push-Ups”, sets: 3, reps: 10, muscle: “Chest”, emoji: “💪” },
{ name: “Plank Hold”, sets: 3, reps: “30s”, muscle: “Core”, emoji: “🧱” },
],
intermediate: [
{ name: “Burpees”, sets: 4, reps: 12, muscle: “Full Body”, emoji: “🔥” },
{ name: “Jump Squats”, sets: 4, reps: 15, muscle: “Legs”, emoji: “⚡” },
{ name: “Mountain Climbers”, sets: 3, reps: “40s”, muscle: “Core”, emoji: “🏔️” },
{ name: “Kettlebell Swings”, sets: 4, reps: 15, muscle: “Full Body”, emoji: “🏋️” },
{ name: “Box Jumps”, sets: 3, reps: 10, muscle: “Legs”, emoji: “📦” },
],
advanced: [
{ name: “HIIT Sprints”, sets: 8, reps: “20s on/10s off”, muscle: “Full Body”, emoji: “🏃” },
{ name: “Barbell Thrusters”, sets: 4, reps: 12, muscle: “Full Body”, emoji: “🏋️” },
{ name: “Battle Ropes”, sets: 5, reps: “30s”, muscle: “Full Body”, emoji: “💥” },
{ name: “Tuck Jumps”, sets: 4, reps: 15, muscle: “Legs/Core”, emoji: “⚡” },
{ name: “Plank to Push-Up”, sets: 3, reps: 12, muscle: “Core/Chest”, emoji: “🔥” },
],
},
muscle: {
beginner: [
{ name: “Push-Ups”, sets: 3, reps: 10, muscle: “Chest”, emoji: “💪” },
{ name: “Dumbbell Rows”, sets: 3, reps: 12, muscle: “Back”, emoji: “🏋️” },
{ name: “Bodyweight Squats”, sets: 3, reps: 15, muscle: “Legs”, emoji: “🦵” },
{ name: “Dumbbell Curl”, sets: 3, reps: 12, muscle: “Biceps”, emoji: “💪” },
{ name: “Plank Hold”, sets: 3, reps: “30s”, muscle: “Core”, emoji: “🧱” },
],
intermediate: [
{ name: “Bench Press”, sets: 4, reps: 8, muscle: “Chest”, emoji: “💪” },
{ name: “Deadlift”, sets: 4, reps: 6, muscle: “Back”, emoji: “🏋️” },
{ name: “Barbell Squats”, sets: 4, reps: 8, muscle: “Legs”, emoji: “🦵” },
{ name: “Overhead Press”, sets: 3, reps: 10, muscle: “Shoulders”, emoji: “🙆” },
{ name: “Pull-Ups”, sets: 3, reps: 8, muscle: “Back”, emoji: “🔝” },
],
advanced: [
{ name: “Power Cleans”, sets: 5, reps: 5, muscle: “Full Body”, emoji: “⚡” },
{ name: “Weighted Pull-Ups”, sets: 4, reps: 6, muscle: “Back”, emoji: “🏋️” },
{ name: “Romanian Deadlift”, sets: 4, reps: 8, muscle: “Hamstrings”, emoji: “💪” },
{ name: “Incline Bench Press”, sets: 4, reps: 8, muscle: “Upper Chest”, emoji: “📈” },
{ name: “Bulgarian Split Squats”, sets: 4, reps: 10, muscle: “Legs”, emoji: “🦵” },
],
},
maintenance: {
beginner: [
{ name: “Brisk Walk”, sets: 1, reps: “20 min”, muscle: “Cardio”, emoji: “🚶” },
{ name: “Push-Ups”, sets: 3, reps: 10, muscle: “Chest”, emoji: “💪” },
{ name: “Bodyweight Squats”, sets: 3, reps: 12, muscle: “Legs”, emoji: “🦵” },
{ name: “Plank Hold”, sets: 3, reps: “30s”, muscle: “Core”, emoji: “🧱” },
{ name: “Dumbbell Rows”, sets: 3, reps: 10, muscle: “Back”, emoji: “🏋️” },
],
intermediate: [
{ name: “Bench Press”, sets: 3, reps: 10, muscle: “Chest”, emoji: “💪” },
{ name: “Deadlift”, sets: 3, reps: 8, muscle: “Back”, emoji: “🏋️” },
{ name: “Pull-Ups”, sets: 3, reps: 8, muscle: “Back”, emoji: “🔝” },
{ name: “Lunges”, sets: 3, reps: 12, muscle: “Legs”, emoji: “🦵” },
{ name: “Cycling”, sets: 1, reps: “20 min”, muscle: “Cardio”, emoji: “🚴” },
],
advanced: [
{ name: “Barbell Squats”, sets: 4, reps: 8, muscle: “Legs”, emoji: “🦵” },
{ name: “Weighted Pull-Ups”, sets: 3, reps: 8, muscle: “Back”, emoji: “🏋️” },
{ name: “Overhead Press”, sets: 3, reps: 10, muscle: “Shoulders”, emoji: “🙆” },
{ name: “Romanian Deadlift”, sets: 3, reps: 10, muscle: “Hamstrings”, emoji: “💪” },
{ name: “Rowing Machine”, sets: 1, reps: “15 min”, muscle: “Cardio”, emoji: “🚣” },
],
},
endurance: {
beginner: [
{ name: “Brisk Walk/Jog”, sets: 1, reps: “20 min”, muscle: “Cardio”, emoji: “🏃” },
{ name: “Jumping Jacks”, sets: 3, reps: “40s”, muscle: “Full Body”, emoji: “⭐” },
{ name: “Step-Ups”, sets: 3, reps: 15, muscle: “Legs”, emoji: “🪜” },
{ name: “High Knees”, sets: 3, reps: “30s”, muscle: “Cardio”, emoji: “🦵” },
{ name: “Plank Hold”, sets: 3, reps: “30s”, muscle: “Core”, emoji: “🧱” },
],
intermediate: [
{ name: “5km Run”, sets: 1, reps: “at pace”, muscle: “Cardio”, emoji: “🏃” },
{ name: “Cycling”, sets: 1, reps: “30 min”, muscle: “Cardio”, emoji: “🚴” },
{ name: “Burpees”, sets: 4, reps: 15, muscle: “Full Body”, emoji: “🔥” },
{ name: “Jump Rope”, sets: 5, reps: “1 min”, muscle: “Cardio”, emoji: “🪢” },
{ name: “Mountain Climbers”, sets: 4, reps: “40s”, muscle: “Core”, emoji: “🏔️” },
],
advanced: [
{ name: “10km Run”, sets: 1, reps: “at pace”, muscle: “Cardio”, emoji: “🏃” },
{ name: “HIIT Intervals”, sets: 10, reps: “30s on/15s off”, muscle: “Full Body”, emoji: “⚡” },
{ name: “Rowing Machine”, sets: 1, reps: “20 min”, muscle: “Cardio”, emoji: “🚣” },
{ name: “Plyometric Lunges”, sets: 4, reps: 12, muscle: “Legs”, emoji: “🦵” },
{ name: “Box Jumps”, sets: 4, reps: 15, muscle: “Legs”, emoji: “📦” },
],
},
};

const mealPlans = {
weightloss: [
{ meal: “Breakfast”, food: “Greek yogurt + berries + chia seeds”, cal: 320, protein: “24g” },
{ meal: “Snack”, food: “Apple + almond butter”, cal: 200, protein: “5g” },
{ meal: “Lunch”, food: “Grilled chicken salad + olive oil dressing”, cal: 480, protein: “42g” },
{ meal: “Snack”, food: “Protein shake + banana”, cal: 250, protein: “25g” },
{ meal: “Dinner”, food: “Baked salmon + roasted vegetables”, cal: 520, protein: “38g” },
],
muscle: [
{ meal: “Breakfast”, food: “4 eggs + oats + whole milk”, cal: 620, protein: “38g” },
{ meal: “Snack”, food: “Cottage cheese + walnuts”, cal: 310, protein: “22g” },
{ meal: “Lunch”, food: “Beef stir-fry + brown rice”, cal: 780, protein: “52g” },
{ meal: “Snack”, food: “Mass gainer shake”, cal: 500, protein: “40g” },
{ meal: “Dinner”, food: “Chicken breast + sweet potato + broccoli”, cal: 680, protein: “55g” },
],
maintenance: [
{ meal: “Breakfast”, food: “Avocado toast + poached eggs”, cal: 420, protein: “20g” },
{ meal: “Snack”, food: “Mixed nuts + orange”, cal: 230, protein: “8g” },
{ meal: “Lunch”, food: “Turkey wrap + side salad”, cal: 520, protein: “35g” },
{ meal: “Snack”, food: “Hummus + veggies”, cal: 180, protein: “7g” },
{ meal: “Dinner”, food: “Grilled shrimp + quinoa + asparagus”, cal: 560, protein: “40g” },
],
};

const ONBOARDING_GOALS = [
{ id: “weightloss”, label: “Lose Weight”, emoji: “🔥” },
{ id: “muscle”, label: “Build Muscle”, emoji: “💪” },
{ id: “maintenance”, label: “Stay Fit”, emoji: “⚖️” },
{ id: “endurance”, label: “Boost Endurance”, emoji: “🏃” },
];

function Onboarding({ onComplete }) {
const [step, setStep] = useState(0);
const [name, setName] = useState(””);
const [weight, setWeight] = useState(””);
const [unit, setUnit] = useState(“kg”);
const [goal, setGoal] = useState(””);
const [level, setLevel] = useState(””);
const [animKey, setAnimKey] = useState(0);

const next = () => { setAnimKey(k => k + 1); setStep(s => s + 1); };
const finish = () => onComplete({ name, weight, unit, goal, level });

return (
<div style={{ minHeight: “100vh”, background: “#060810”, display: “flex”, flexDirection: “column”, alignItems: “center”, justifyContent: “center”, padding: 24, fontFamily: “‘DM Sans’, sans-serif” }}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Bebas+Neue&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; } @keyframes fadeSlide { from { opacity:0; transform: translateX(24px); } to { opacity:1; transform: translateX(0); } } .ob-slide { animation: fadeSlide 0.3s ease forwards; } .ob-input { background: #0e1220; border: 1.5px solid #1e2a45; border-radius: 12px; padding: 14px 16px; color: #e8eef8; font-family: 'DM Sans',sans-serif; font-size: 16px; width: 100%; outline: none; transition: border 0.2s; } .ob-input:focus { border-color: #3b82f6; } .ob-input::placeholder { color: #3a4560; } .ob-goal { background: #0e1220; border: 1.5px solid #1e2a45; border-radius: 14px; padding: 16px; cursor: pointer; transition: all 0.2s; display: flex; flex-direction: column; align-items: center; gap: 8px; } .ob-goal.sel { border-color: #3b82f6; background: #0d1a35; } .ob-goal:hover:not(.sel) { border-color: #2a3a5e; } .ob-btn { background: #3b82f6; border: none; border-radius: 12px; padding: 14px; color: white; font-family: 'DM Sans',sans-serif; font-size: 15px; font-weight: 600; cursor: pointer; width: 100%; transition: background 0.2s; } .ob-btn:hover { background: #2563eb; } .ob-btn:disabled { background: #1e2a45; color: #3a4560; cursor: not-allowed; } .unit-btn { background: #0e1220; border: 1.5px solid #1e2a45; border-radius: 8px; padding: 10px 16px; color: #aaa; cursor: pointer; font-family: 'DM Sans',sans-serif; font-size: 13px; transition: all 0.2s; } .unit-btn.sel { border-color: #3b82f6; color: #3b82f6; background: #0d1a35; }`}</style>

```
  <div style={{ display: "flex", gap: 8, marginBottom: 40 }}>
    {[0,1,2,3].map(i => (
      <div key={i} style={{ width: i === step ? 28 : 8, height: 8, borderRadius: 4, background: i <= step ? "#3b82f6" : "#1e2a45", transition: "all 0.3s" }} />
    ))}
  </div>

  <div key={animKey} className="ob-slide" style={{ width: "100%", maxWidth: 380, display: "flex", flexDirection: "column", gap: 20 }}>
    {step === 0 && <>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 38, letterSpacing: 4, color: "#e8eef8" }}>STRIDE</div>
        <div style={{ fontSize: 11, color: "#2a3a5a", letterSpacing: 2, textTransform: "uppercase", marginTop: 4 }}>Fitness · Powered by AI</div>
      </div>
      <div style={{ fontSize: 22, fontWeight: 600, color: "#e8eef8", textAlign: "center" }}>What's your name?</div>
      <div style={{ fontSize: 14, color: "#3a4a6a", textAlign: "center" }}>Let's personalise your experience</div>
      <input className="ob-input" placeholder="Enter your name" value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && name.trim() && next()} autoFocus />
      <button className="ob-btn" onClick={next} disabled={!name.trim()}>Continue →</button>
    </>}

    {step === 1 && <>
      <div style={{ fontSize: 22, fontWeight: 600, color: "#e8eef8", textAlign: "center" }}>Hey {name}! 👋</div>
      <div style={{ fontSize: 14, color: "#3a4a6a", textAlign: "center" }}>What's your current weight?</div>
      <div style={{ display: "flex", gap: 10 }}>
        <input className="ob-input" placeholder="e.g. 75" type="number" value={weight} onChange={e => setWeight(e.target.value)} style={{ flex: 1 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {["kg", "lbs"].map(u => (
            <button key={u} className={`unit-btn ${unit === u ? "sel" : ""}`} onClick={() => setUnit(u)}>{u}</button>
          ))}
        </div>
      </div>
      <button className="ob-btn" onClick={next} disabled={!weight}>Continue →</button>
    </>}

    {step === 2 && <>
      <div style={{ fontSize: 22, fontWeight: 600, color: "#e8eef8", textAlign: "center" }}>What's your main goal?</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {ONBOARDING_GOALS.map(g => (
          <div key={g.id} className={`ob-goal ${goal === g.id ? "sel" : ""}`} onClick={() => setGoal(g.id)}>
            <div style={{ fontSize: 28 }}>{g.emoji}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: goal === g.id ? "#3b82f6" : "#8899bb" }}>{g.label}</div>
          </div>
        ))}
      </div>
      <button className="ob-btn" onClick={next} disabled={!goal}>Continue →</button>
    </>}

    {step === 3 && <>
      <div style={{ fontSize: 22, fontWeight: 600, color: "#e8eef8", textAlign: "center" }}>Your fitness level?</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {[["beginner","Just getting started","🌱"],["intermediate","Training for a while","⚡"],["advanced","Serious athlete","🏆"]].map(([l, desc, emoji]) => (
          <div key={l} className={`ob-goal ${level === l ? "sel" : ""}`} onClick={() => setLevel(l)} style={{ flexDirection: "row", justifyContent: "flex-start", gap: 14, padding: "14px 16px" }}>
            <span style={{ fontSize: 24 }}>{emoji}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: level === l ? "#3b82f6" : "#e8eef8" }}>{l.charAt(0).toUpperCase()+l.slice(1)}</div>
              <div style={{ fontSize: 12, color: "#3a4a6a" }}>{desc}</div>
            </div>
          </div>
        ))}
      </div>
      <button className="ob-btn" onClick={finish} disabled={!level}>Let's Go 🚀</button>
    </>}
  </div>
</div>
```

);
}

// ── Nutrition Tab ────────────────────────────────────────────────────────────
function NutritionTab({ user, goal, setGoal, mealPlans, foodLog, setFoodLog }) {
const [view, setView] = useState(“tracker”); // “tracker” | “plan” | “scanner”
const [scanning, setScanning] = useState(false);
const [scanResult, setScanResult] = useState(null);
const [scanError, setScanError] = useState(””);
const [imagePreview, setImagePreview] = useState(null);
const [manualEntry, setManualEntry] = useState({ name: “”, calories: “”, protein: “”, carbs: “”, fat: “”, weight: “” });
const [showManual, setShowManual] = useState(false);
const fileRef = useRef(null);

const GOALS = { weightloss: 1800, muscle: 2900, maintenance: 2200 };
const PROTEIN_GOALS = { weightloss: 140, muscle: 200, maintenance: 160 };
const calsToday = foodLog.reduce((a, f) => a + Number(f.calories || 0), 0);
const proteinToday = foodLog.reduce((a, f) => a + Number(f.protein || 0), 0);
const carbsToday = foodLog.reduce((a, f) => a + Number(f.carbs || 0), 0);
const fatToday = foodLog.reduce((a, f) => a + Number(f.fat || 0), 0);
const calGoal = GOALS[goal] || 2200;
const proteinGoal = PROTEIN_GOALS[goal] || 160;

const handleImageUpload = async (e) => {
const file = e.target.files[0];
if (!file) return;
setScanResult(null);
setScanError(””);
setScanning(true);
const reader = new FileReader();
reader.onload = async (ev) => {
const base64 = ev.target.result.split(”,”)[1];
const mediaType = file.type || “image/jpeg”;
setImagePreview(ev.target.result);
try {
const res = await fetch(“https://api.anthropic.com/v1/messages”, {
method: “POST”,
headers: { “Content-Type”: “application/json” },
body: JSON.stringify({
model: “claude-sonnet-4-20250514”,
max_tokens: 600,
system: `You are a nutrition label analyzer. The user will send a photo of a food label, packaged food, or a meal. Extract the nutritional information and return ONLY a valid JSON object with these exact fields: {"name":"food name","calories":number,"protein":number,"carbs":number,"fat":number,"sugar":number,"fiber":number,"sodium":number,"servingSize":"e.g. 100g or 1 cup","weight":"estimated grams if visible or null"}. All numeric values should be per serving as shown on the label. If it's a meal photo (not a label), estimate the macros based on visible ingredients. Never return anything other than this JSON object.`,
messages: [{
role: “user”,
content: [
{ type: “image”, source: { type: “base64”, media_type: mediaType, data: base64 } },
{ type: “text”, text: “Analyze this food label or meal photo and return the nutrition JSON.” }
]
}],
}),
});
const data = await res.json();
const raw = data.content?.filter(c => c.type === “text”).map(c => c.text).join(””) || “”;
const clean = raw.replace(/`json|`/g, “”).trim();
const parsed = JSON.parse(clean);
setScanResult(parsed);
} catch {
setScanError(“Couldn’t read the label — try a clearer photo or enter manually.”);
}
setScanning(false);
};
reader.readAsDataURL(file);
};

const addScannedFood = () => {
if (!scanResult) return;
setFoodLog(prev => […prev, { …scanResult, id: Date.now(), time: new Date().toLocaleTimeString([], { hour: “2-digit”, minute: “2-digit” }) }]);
setScanResult(null);
setImagePreview(null);
setScanError(””);
setView(“tracker”);
};

const addManualFood = () => {
if (!manualEntry.name.trim() || !manualEntry.calories) return;
setFoodLog(prev => […prev, { …manualEntry, id: Date.now(), time: new Date().toLocaleTimeString([], { hour: “2-digit”, minute: “2-digit” }) }]);
setManualEntry({ name: “”, calories: “”, protein: “”, carbs: “”, fat: “”, weight: “” });
setShowManual(false);
};

const pct = (val, max) => Math.min(100, Math.round((val / max) * 100));

return (
<div style={{ display: “flex”, flexDirection: “column”, gap: 16 }}>
{/* Sub-nav */}
<div style={{ display: “flex”, gap: 8 }}>
{[[“tracker”,“📊 Tracker”],[“scanner”,“📷 Scan Label”],[“plan”,“🍽 Meal Plan”]].map(([v, label]) => (
<button key={v} className={`seg-btn ${view === v ? "active" : ""}`} onClick={() => { setView(v); setScanResult(null); setImagePreview(null); setScanError(””); }} style={{ flex: 1, textAlign: “center” }}>{label}</button>
))}
</div>

```
  {/* ── TRACKER ── */}
  {view === "tracker" && (
    <>
      {/* Macro rings summary */}
      <div className="card" style={{ background: "#090f1e", borderColor: "#1a3060" }}>
        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 1, marginBottom: 14 }}>TODAY'S MACROS</div>
        <div style={{ display: "flex", justifyContent: "space-around", marginBottom: 16 }}>
          {[{label:"Calories",val:calsToday,goal:calGoal,color:"#3b82f6",unit:"kcal"},{label:"Protein",val:proteinToday,goal:proteinGoal,color:"#60a5fa",unit:"g"},{label:"Carbs",val:carbsToday,goal:Math.round(calGoal*0.45/4),color:"#93c5fd",unit:"g"},{label:"Fat",val:fatToday,goal:Math.round(calGoal*0.25/9),color:"#bfdbfe",unit:"g"}].map(m => (
            <div key={m.label} style={{ textAlign: "center" }}>
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="22" fill="none" stroke="#1a2540" strokeWidth="5"/>
                <circle cx="28" cy="28" r="22" fill="none" stroke={m.color} strokeWidth="5"
                  strokeDasharray={`${2 * Math.PI * 22}`}
                  strokeDashoffset={`${2 * Math.PI * 22 * (1 - pct(m.val, m.goal) / 100)}`}
                  strokeLinecap="round" transform="rotate(-90 28 28)" style={{ transition: "stroke-dashoffset 0.6s ease" }}/>
                <text x="28" y="33" textAnchor="middle" fill={m.color} fontSize="11" fontWeight="700">{pct(m.val, m.goal)}%</text>
              </svg>
              <div style={{ fontSize: 11, color: m.color, fontWeight: 600, marginTop: 4 }}>{m.label}</div>
              <div style={{ fontSize: 10, color: "#2a3a5a" }}>{m.val}/{m.goal}{m.unit}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {[["weightloss","🔥 Cut"],["muscle","💪 Bulk"],["maintenance","⚖️ Maintain"]].map(([g, label]) => (
            <button key={g} className={`seg-btn ${goal === g ? "active" : ""}`} onClick={() => setGoal(g)} style={{ flex: 1, fontSize: 11, padding: "6px 8px" }}>{label}</button>
          ))}
        </div>
      </div>

      {/* Food log */}
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 1 }}>FOOD LOG</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setShowManual(s => !s)} style={{ background: "#0d1a35", border: "1px solid #1e3a6a", borderRadius: 8, padding: "5px 10px", color: "#3b82f6", fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>+ Manual</button>
            <button onClick={() => setView("scanner")} style={{ background: "#3b82f6", border: "none", borderRadius: 8, padding: "5px 10px", color: "white", fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>📷 Scan</button>
          </div>
        </div>

        {showManual && (
          <div style={{ background: "#060810", borderRadius: 12, padding: 14, marginBottom: 14, display: "flex", flexDirection: "column", gap: 10 }}>
            <input className="ex-input" placeholder="Food name" value={manualEntry.name} onChange={e => setManualEntry({...manualEntry, name: e.target.value})} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <input className="ex-input" placeholder="Calories (kcal)" type="number" value={manualEntry.calories} onChange={e => setManualEntry({...manualEntry, calories: e.target.value})} />
              <input className="ex-input" placeholder="Weight (g)" type="number" value={manualEntry.weight} onChange={e => setManualEntry({...manualEntry, weight: e.target.value})} />
              <input className="ex-input" placeholder="Protein (g)" type="number" value={manualEntry.protein} onChange={e => setManualEntry({...manualEntry, protein: e.target.value})} />
              <input className="ex-input" placeholder="Carbs (g)" type="number" value={manualEntry.carbs} onChange={e => setManualEntry({...manualEntry, carbs: e.target.value})} />
              <input className="ex-input" placeholder="Fat (g)" type="number" value={manualEntry.fat} onChange={e => setManualEntry({...manualEntry, fat: e.target.value})} />
            </div>
            <button onClick={addManualFood} disabled={!manualEntry.name.trim() || !manualEntry.calories} style={{ background: !manualEntry.name.trim() || !manualEntry.calories ? "#1a2540" : "#3b82f6", border: "none", borderRadius: 10, padding: "10px", color: !manualEntry.name.trim() || !manualEntry.calories ? "#3a4a6a" : "white", fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 600, cursor: !manualEntry.name.trim() || !manualEntry.calories ? "not-allowed" : "pointer" }}>
              Add Food
            </button>
          </div>
        )}

        {foodLog.length === 0 ? (
          <div style={{ textAlign: "center", padding: "24px 0", color: "#1e2a40", fontSize: 13 }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🍽️</div>
            No foods logged yet — scan a label or add manually
          </div>
        ) : (
          foodLog.map((f, i) => (
            <div key={f.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: i < foodLog.length - 1 ? "1px solid #1a2540" : "none" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#e8eef8" }}>{f.name}</div>
                <div style={{ fontSize: 11, color: "#2a3a5a", marginTop: 2 }}>
                  {f.weight ? `${f.weight}g · ` : ""}{f.time}
                  {f.protein ? ` · P: ${f.protein}g` : ""}
                  {f.carbs ? ` · C: ${f.carbs}g` : ""}
                  {f.fat ? ` · F: ${f.fat}g` : ""}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#3b82f6" }}>{f.calories} <span style={{ fontSize: 10, color: "#2a3a5a", fontWeight: 400 }}>kcal</span></div>
                <button onClick={() => setFoodLog(prev => prev.filter(x => x.id !== f.id))} style={{ background: "none", border: "none", color: "#2a3a5a", cursor: "pointer", fontSize: 14, padding: "2px 4px" }}>✕</button>
              </div>
            </div>
          ))
        )}
      </div>

      {foodLog.length > 0 && (
        <div style={{ display: "flex", gap: 10 }}>
          {[{label:"Remaining",val:Math.max(0,calGoal-calsToday),color:"#3b82f6"},{label:"Logged",val:calsToday,color:"#60a5fa"}].map(s => (
            <div key={s.label} className="card" style={{ flex: 1, textAlign: "center", padding: "14px 8px" }}>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 22, color: s.color }}>{s.val}</div>
              <div style={{ fontSize: 11, color: "#1e2a40" }}>{s.label} kcal</div>
            </div>
          ))}
        </div>
      )}
    </>
  )}

  {/* ── SCANNER ── */}
  {view === "scanner" && (
    <>
      <div className="card" style={{ background: "#090f1e", borderColor: "#1a3060", textAlign: "center" }}>
        <div style={{ fontSize: 36, marginBottom: 10 }}>📷</div>
        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 1, color: "#3b82f6", marginBottom: 6 }}>SCAN NUTRITION LABEL</div>
        <div style={{ fontSize: 13, color: "#4a5a7a", marginBottom: 16, lineHeight: 1.5 }}>
          Take a photo of any food label, barcode area, or even a meal — AI will extract all the macros instantly.
        </div>
        <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={handleImageUpload} style={{ display: "none" }} />
        <button onClick={() => fileRef.current?.click()} style={{ background: "#3b82f6", border: "none", borderRadius: 12, padding: "13px 28px", color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", width: "100%", marginBottom: 10 }}>
          📷 Take Photo / Upload Image
        </button>
        <div style={{ fontSize: 12, color: "#1e2a40" }}>Supports photos, screenshots, and gallery images</div>
      </div>

      {imagePreview && (
        <div className="card" style={{ padding: 12 }}>
          <img src={imagePreview} alt="Scanned" style={{ width: "100%", borderRadius: 10, maxHeight: 200, objectFit: "cover" }} />
        </div>
      )}

      {scanning && (
        <div className="card" style={{ textAlign: "center", padding: "20px" }}>
          <div style={{ fontSize: 13, color: "#3b82f6", marginBottom: 8 }}>🤖 Analysing nutrition label...</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 5 }}>
            <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
          </div>
        </div>
      )}

      {scanError && (
        <div className="card" style={{ background: "#1a0a0a", borderColor: "#4a1a1a" }}>
          <div style={{ fontSize: 13, color: "#ef4444" }}>{scanError}</div>
          <button onClick={() => { setShowManual(true); setView("tracker"); }} style={{ marginTop: 10, background: "none", border: "1px solid #2a3a5a", borderRadius: 8, padding: "7px 14px", color: "#4a5a7a", fontSize: 12, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Enter Manually Instead</button>
        </div>
      )}

      {scanResult && !scanning && (
        <div className="card" style={{ borderColor: "#1e3a6a" }}>
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 1, color: "#3b82f6", marginBottom: 14 }}>✅ SCAN RESULT</div>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#e8eef8", marginBottom: 12 }}>{scanResult.name}</div>
          {scanResult.servingSize && <div style={{ fontSize: 12, color: "#3a4a6a", marginBottom: 12 }}>Serving: {scanResult.servingSize}{scanResult.weight ? ` · ${scanResult.weight}g` : ""}</div>}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            {[
              {label:"Calories",val:scanResult.calories,unit:"kcal",color:"#3b82f6"},
              {label:"Protein",val:scanResult.protein,unit:"g",color:"#60a5fa"},
              {label:"Carbohydrates",val:scanResult.carbs,unit:"g",color:"#93c5fd"},
              {label:"Fat",val:scanResult.fat,unit:"g",color:"#bfdbfe"},
              {label:"Sugar",val:scanResult.sugar,unit:"g",color:"#7dd3fc"},
              {label:"Fiber",val:scanResult.fiber,unit:"g",color:"#38bdf8"},
            ].filter(m => m.val != null).map(m => (
              <div key={m.label} style={{ background: "#060810", borderRadius: 10, padding: "10px 12px" }}>
                <div style={{ fontSize: 11, color: "#2a3a5a", marginBottom: 3 }}>{m.label}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: m.color }}>{m.val}<span style={{ fontSize: 11, fontWeight: 400, color: "#2a3a5a" }}> {m.unit}</span></div>
              </div>
            ))}
          </div>
          {scanResult.sodium != null && <div style={{ fontSize: 12, color: "#2a3a5a", marginBottom: 14 }}>Sodium: {scanResult.sodium}mg</div>}
          <button onClick={addScannedFood} style={{ background: "#3b82f6", border: "none", borderRadius: 12, padding: "13px", color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", width: "100%" }}>
            + Add to Food Log
          </button>
        </div>
      )}
    </>
  )}

  {/* ── MEAL PLAN ── */}
  {view === "plan" && (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[["weightloss","🔥 Cut"],["muscle","💪 Bulk"],["maintenance","⚖️ Maintain"]].map(([g, label]) => (
          <button key={g} className={`seg-btn ${goal === g ? "active" : ""}`} onClick={() => setGoal(g)}>{label}</button>
        ))}
      </div>
      <div className="card">
        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 1, marginBottom: 14 }}>TODAY'S MEAL PLAN</div>
        {mealPlans[goal].map((m, i) => (
          <div key={i} className="meal-row">
            <div>
              <div style={{ fontSize: 10, color: "#3b82f6", fontWeight: 700, marginBottom: 3, letterSpacing: 0.5 }}>{m.meal.toUpperCase()}</div>
              <div style={{ fontSize: 13, color: "#8aa0c0", maxWidth: 210 }}>{m.food}</div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#e8eef8" }}>{m.cal}</div>
              <div style={{ fontSize: 10, color: "#1e2a40" }}>kcal</div>
              <div style={{ fontSize: 11, color: "#60a5fa", marginTop: 2 }}>{m.protein} protein</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        {[{label:"Target Calories",value:GOALS[goal]||2200,color:"#3b82f6"},{label:"Target Protein",value:`${PROTEIN_GOALS[goal]||160}g`,color:"#60a5fa"}].map(s => (
          <div key={s.label} className="card" style={{ flex: 1, textAlign: "center" }}>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 24, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "#1e2a40" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </>
  )}
</div>
```

);
}

const GOALS_MAP = { weightloss: 1800, muscle: 2900, maintenance: 2200 };
const PROTEIN_GOALS_MAP = { weightloss: 140, muscle: 200, maintenance: 160 };

// Splash screen shown for ~3s on launch
function SplashScreen({ fading }) {
return (
<div style={{
minHeight: “100vh”, background: “#060810”,
display: “flex”, flexDirection: “column”, alignItems: “center”, justifyContent: “center”,
opacity: fading ? 0 : 1, transition: “opacity 0.8s ease”,
fontFamily: “‘DM Sans’, sans-serif”,
}}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap'); @keyframes splashPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.85;transform:scale(1.05)} } @keyframes splashFadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} } @keyframes loadBar { from{width:0%} to{width:100%} }`}</style>

```
  {/* Animated logo icon */}
  <div style={{ animation: "splashPulse 2s ease-in-out infinite" }}>
    <svg width="120" height="120" viewBox="0 0 100 100" fill="none">
      <defs>
        <linearGradient id="sBg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0d1a35"/><stop offset="100%" stopColor="#080c18"/>
        </linearGradient>
        <linearGradient id="sBolt" x1="20" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#93c5fd"/><stop offset="100%" stopColor="#1d4ed8"/>
        </linearGradient>
        <linearGradient id="sArc" x1="0" y1="50" x2="100" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b82f6"/><stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.15"/>
        </linearGradient>
        <filter id="sGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* App icon background */}
      <rect width="100" height="100" rx="24" fill="url(#sBg)"/>
      <rect width="100" height="100" rx="24" fill="none" stroke="#1e3a6a" strokeWidth="1.5"/>
      {/* Arc rings */}
      <path d="M 18 50 A 32 32 0 0 1 50 18" stroke="url(#sArc)" strokeWidth="5.5" strokeLinecap="round" fill="none"/>
      <path d="M 82 50 A 32 32 0 0 1 50 82" stroke="#1d4ed8" strokeWidth="5.5" strokeLinecap="round" fill="none" opacity="0.4"/>
      {/* Dumbbell bar */}
      <rect x="28" y="47" width="44" height="6" rx="3" fill="#1e3a6a"/>
      {/* Left plate */}
      <rect x="18" y="36" width="13" height="28" rx="5" fill="#1a3060"/>
      <rect x="20" y="38.5" width="9" height="23" rx="3" fill="#0d1630" stroke="#2a4a80" strokeWidth="0.8"/>
      {/* Right plate */}
      <rect x="69" y="36" width="13" height="28" rx="5" fill="#1a3060"/>
      <rect x="71" y="38.5" width="9" height="23" rx="3" fill="#0d1630" stroke="#2a4a80" strokeWidth="0.8"/>
      {/* Lightning bolt with glow */}
      <path d="M 56 19 L 43 51 L 52 51 L 44 81 L 61 47 L 51 47 Z" fill="url(#sBolt)" filter="url(#sGlow)"/>
      <path d="M 56 19 L 48 42 L 54 42 Z" fill="white" opacity="0.22"/>
    </svg>
  </div>

  {/* Wordmark */}
  <div style={{ marginTop: 24, animation: "splashFadeUp 0.6s ease 0.25s both", textAlign: "center" }}>
    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, letterSpacing: 6, color: "#e8eef8", lineHeight: 1 }}>
      STRIDE
    </div>
    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 8, color: "#3b82f6", marginTop: 4, textAlign: "center" }}>
      FITNESS
    </div>
  </div>

  {/* Loading bar */}
  <div style={{ marginTop: 52, width: 72, height: 3, background: "#111827", borderRadius: 2, overflow: "hidden", animation: "splashFadeUp 0.4s ease 0.5s both" }}>
    <div style={{ height: "100%", background: "linear-gradient(90deg, #1d4ed8, #60a5fa)", borderRadius: 2, animation: "loadBar 2.6s ease forwards" }}/>
  </div>
</div>
```

);
}

export default function FitnessApp() {
const [splash, setSplash] = useState(“show”); // “show” | “fading” | “done”

useEffect(() => {
const t1 = setTimeout(() => setSplash(“fading”), 2700);
const t2 = setTimeout(() => setSplash(“done”), 3500);
return () => { clearTimeout(t1); clearTimeout(t2); };
}, []);

if (splash !== “done”) return <SplashScreen fading={splash === “fading”} />;
return <AppShell />;
}

function AppShell() {
const [user, setUser] = useState(() => {
try { const s = localStorage.getItem(“ff_user”); return s ? JSON.parse(s) : null; } catch { return null; }
});
const [activeTab, setActiveTab] = useState(“Dashboard”);
const [level, setLevel] = useState(() => {
try { const s = localStorage.getItem(“ff_user”); return s ? JSON.parse(s).level || “beginner” : “beginner”; } catch { return “beginner”; }
});
const [goal, setGoal] = useState(() => {
try { const s = localStorage.getItem(“ff_user”); const u = s ? JSON.parse(s) : null; return u && [“weightloss”,“muscle”,“maintenance”].includes(u.goal) ? u.goal : “weightloss”; } catch { return “weightloss”; }
});
const [messages, setMessages] = useState(() => {
try { const s = localStorage.getItem(“ff_user”); const u = s ? JSON.parse(s) : null;
return u ? [{ role: “assistant”, text: `Welcome back ${u.name}! 💙 Ready to crush today's session? Ask me anything.` }] : null;
} catch { return null; }
});
const [input, setInput] = useState(””);
const [loading, setLoading] = useState(false);
const [checked, setChecked] = useState({});
const [workoutHistory, setWorkoutHistory] = useState(() => {
try { const s = localStorage.getItem(“ff_workout_history”); return s ? JSON.parse(s) : []; } catch { return []; }
});
const [foodLog, setFoodLog] = useState(() => {
try {
// Only keep today’s food log
const s = localStorage.getItem(“ff_food_log”);
if (!s) return [];
const parsed = JSON.parse(s);
const today = new Date().toDateString();
return parsed.date === today ? parsed.items : [];
} catch { return []; }
});
const [customExercises, setCustomExercises] = useState([]);
const [showAddExercise, setShowAddExercise] = useState(false);
const [newEx, setNewEx] = useState({ name: “”, sets: “”, reps: “”, muscle: “” });
const [adaptedPlan, setAdaptedPlan] = useState(null);
const [adaptingWorkout, setAdaptingWorkout] = useState(false);
const chatRef = useRef(null);

// Persist food log daily
useEffect(() => {
try { localStorage.setItem(“ff_food_log”, JSON.stringify({ date: new Date().toDateString(), items: foodLog })); } catch {}
}, [foodLog]);

// Persist workout history
useEffect(() => {
try { localStorage.setItem(“ff_workout_history”, JSON.stringify(workoutHistory)); } catch {}
}, [workoutHistory]);

useEffect(() => {
if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
}, [messages, loading]);

// Adapt the workout plan based on history using AI
const adaptWorkoutFromHistory = async (history, currentLevel, userData) => {
if (history.length === 0) return;
setAdaptingWorkout(true);
try {
const summary = history.slice(-7).map(s =>
`${s.date}: completed ${s.completed.length}/${s.total} exercises (${s.level} plan) — ${s.completed.map(e => e.name).join(", ")}`
).join(”\n”);
const res = await fetch(“https://api.anthropic.com/v1/messages”, {
method: “POST”,
headers: { “Content-Type”: “application/json” },
body: JSON.stringify({
model: “claude-sonnet-4-20250514”,
max_tokens: 800,
system: `You are a fitness coach AI. Based on the user's recent workout history, return an adapted workout plan as a JSON array only — no explanation, no markdown, just raw JSON. Each item: {"name":"...","sets":N,"reps":"...","muscle":"...","emoji":"..."}. Max 6 exercises. Adjust volume/difficulty based on consistency: if they complete most exercises, progress them; if they skip a lot, simplify. User: ${userData.name}, ${userData.weight}${userData.unit}, goal: ${userData.goal}, level: ${currentLevel}.`,
messages: [{ role: “user”, content: `Recent workout history:\n${summary}\n\nReturn an adapted workout plan JSON array.` }],
}),
});
const data = await res.json();
const raw = data.content?.map(c => c.text || “”).join(””) || “”;
const clean = raw.replace(/`json|`/g, “”).trim();
const parsed = JSON.parse(clean);
if (Array.isArray(parsed) && parsed.length > 0) setAdaptedPlan(parsed);
} catch { /* silently fail, fallback to default plan */ }
setAdaptingWorkout(false);
};

const handleOnboardingComplete = (userData) => {
try { localStorage.setItem(“ff_user”, JSON.stringify(userData)); } catch {}
setUser(userData);
setLevel(userData.level);
setGoal([“weightloss”,“muscle”,“maintenance”].includes(userData.goal) ? userData.goal : “maintenance”);
setMessages([{
role: “assistant”,
text: `Hey ${userData.name}! 💙 I'm your AI fitness coach. You're ${userData.weight}${userData.unit} and aiming to ${ONBOARDING_GOALS.find(g => g.id === userData.goal)?.label.toLowerCase()}. Ask me anything — supplements, workouts, nutrition, recovery, anything!`,
}]);
};

const getSmartReply = (msg, user) => {
const m = msg.toLowerCase().trim();
const name = user?.name?.split(” “)[0] || “there”;
const goal = user?.goal || “muscle”;
const level = user?.level || “beginner”;
const w = parseFloat(user?.weight) || 70;
const unit = user?.unit || “kg”;
const kg = unit === “lbs” ? Math.round(w * 0.453) : w;
const goalLabel = ONBOARDING_GOALS.find(g => g.id === goal)?.label || “your goal”;
const protein = Math.round(kg * (goal === “muscle” ? 2.2 : goal === “weightloss” ? 2.0 : 1.8));
const calories = goal === “muscle” ? Math.round(kg * 38) : goal === “weightloss” ? Math.round(kg * 26) : Math.round(kg * 32);

```
// Greetings
if (m.match(/^(hi|hey|hello|sup|what'?s up|yo|hiya|howdy)[\s!?]*$/)) return `Hey ${name}! 💙 I'm your STRIDE coach — ask me literally anything. Workouts, food, supplements, injuries, mindset, you name it. What's on your mind? 🔥`;

// Thanks
if (m.match(/thank|cheers|appreciate|helpful/)) return `Anytime ${name}! 💙 That's what I'm here for. Keep showing up every day — the results will follow. Anything else you want to work through? 🔥`;

// How are you / general chat
if (m.match(/how are you|you ok|you good/)) return `I'm locked in and ready to help you crush your goals ${name} 💙 More importantly — how are YOU feeling? Energy good? Sleeping well? Recovery on point? Let me know what you need!`;

// Creatine
if (m.match(/creatine/)) {
  if (m.match(/worth|should i|good|take|try/)) return `Yes ${name}, creatine is absolutely worth it 💪 It's the most researched supplement in sports science — it works by replenishing ATP faster so you can do more reps before fatiguing. For ${goalLabel}: take 3-5g every day (consistency matters more than timing). No loading phase needed. Expect +5-10% strength and noticeably better workouts within 2 weeks. Pair with water — it draws fluid into muscles so stay hydrated!`;
  if (m.match(/when|time|take|morning|night|before|after/)) return `Timing doesn't matter much for creatine ${name} — consistency does 📅 Take 3-5g at the same time daily so you don't forget. Post-workout with a meal is a popular choice since blood flow is high, but honestly morning, evening, whenever. Just every single day — it takes ~2 weeks to saturate your muscles.`;
  if (m.match(/side effect|safe|danger|bad|harm/)) return `Creatine is very safe ${name} 🙌 Decades of research back this up. The only "side effect" is water retention in muscle tissue (which is a good thing — more cell volume = better pumps). Stay hydrated and you're fine. It's not a steroid, doesn't affect hormones, and is safe for long-term use. One of the most studied supplements ever.`;
  return `Creatine monohydrate is a top-tier supplement ${name} 💪 3-5g daily, don't overthink it. Works for ${goalLabel} — more ATP = more output every session. Take it consistently and you'll notice the difference within 2 weeks. What specifically do you want to know about it?`;
}

// Protein questions
if (m.match(/how much protein|protein intake|protein goal|enough protein|protein per day/)) return `Based on your stats ${name} (${w}${unit}), here's your protein target 🥩\n\nFor ${goalLabel}: ${protein}g protein per day\n\nSpread it across 3-5 meals — your body absorbs protein best in 30-50g hits. Good sources: chicken breast, eggs, Greek yogurt, tuna, cottage cheese, whey protein. If you're consistently hitting ${protein}g, you're doing better than 90% of people in the gym.`;

if (m.match(/protein powder|whey|protein shake|casein/)) return `Protein powder is just convenient food ${name} — not magic 🥤 Whey is best post-workout (fast absorbing). Casein is great before bed (slow release). Go for one with 20-25g protein per scoop and minimal sugar. You don't NEED it if you hit your ${protein}g from whole foods — but it makes life easier. Aim to get 70-80% from real food, 20-30% from shakes.`;

// Macro questions
if (m.match(/macro|calorie|caloric|how many cal|calorie goal|deficit|surplus/)) return `Here are your personalised macros ${name} 📊\n\n🔥 Calories: ${calories} kcal/day\n🥩 Protein: ${protein}g\n🍞 Carbs: ${Math.round(calories * 0.45 / 4)}g\n🥑 Fat: ${Math.round(calories * 0.25 / 9)}g\n\n${goal === "weightloss" ? "You're in a ~500 cal deficit — sustainable fat loss without losing muscle." : goal === "muscle" ? "Slight surplus to fuel muscle growth without excess fat gain." : "Maintenance to perform well and stay at your current weight."}\n\nTrack with MyFitnessPal for 2 weeks to build awareness — after that it becomes second nature!`;

// Meal plan
if (m.match(/meal plan|what should i eat|daily diet|full day of eating|plan my meals/)) return `Here's a full day for ${goalLabel} ${name} 🍽️\n\n🌅 Breakfast: 3 eggs + oats (50g) + banana\n🥗 Lunch: 150g chicken breast + rice (80g dry) + broccoli\n🍎 Snack: Greek yogurt (200g) + handful of almonds\n🍗 Dinner: Salmon fillet + sweet potato + spinach\n🌙 Optional: Cottage cheese before bed (slow protein)\n\nTotal: ~${calories} kcal, ~${protein}g protein. Adjust portions up or down based on hunger and progress week to week!`;

// Specific foods
if (m.match(/rice|pasta|carb|bread/)) return `Carbs aren't the enemy ${name} 🍚 For ${goalLabel}, carbs fuel your workouts and support recovery. Eat most of them around training — before for energy, after to replenish glycogen. White rice, oats, sweet potato, and fruit are all great options. The total calories and protein matter far more than whether you eat "clean" carbs or not.`;

if (m.match(/egg|eggs/)) return `Eggs are one of the best foods you can eat ${name} 🥚 One whole egg has ~6g protein and loads of vitamins (D, B12, choline). The yolk has the good stuff — don't throw it away! Eggs are cheap, fast, and incredibly nutritious. Aim for 2-4 whole eggs a day — the cholesterol concern is largely outdated for healthy people.`;

if (m.match(/coffee|caffeine/)) return `Coffee is actually a solid pre-workout ${name} ☕ 200-400mg caffeine (1-2 strong coffees) taken 30-45 min before training boosts focus, strength, and endurance. It's one of the most evidence-backed performance supplements. Just don't take it within 6 hours of sleep or you'll wreck your recovery. Black coffee preferred — keeps it calorie-free!`;

// Supplements
if (m.match(/supplement|what (should|do) i take|best supplement/)) return `The supplement stack that actually works ${name} 💊\n\n✅ Creatine monohydrate — 3-5g daily (strength & muscle)\n✅ Vitamin D3 — 2000-4000 IU daily (most people are deficient)\n✅ Omega-3 — 2-3g EPA/DHA daily (inflammation & heart health)\n✅ Protein powder — only if you struggle to hit ${protein}g from food\n✅ Magnesium glycinate — 300mg before bed (sleep & recovery)\n\nThat's it. Ignore the fancy stuff — these five cover 95% of the benefit for ${goalLabel}.`;

if (m.match(/pre.?workout|pre workout/)) return `Pre-workout can be useful ${name} but most are overpriced ⚡ The key ingredients that actually work: Caffeine (200mg), Beta-Alanine (3.2g — causes tingling, normal!), and Citrulline (6-8g for pumps). Check the label — if it has these at those doses, it's legit. Or just have a strong coffee + banana 30 min before training and save your money!`;

if (m.match(/fat burner|weight loss pill|thermogenic/)) return `Honest answer ${name}: fat burners are mostly marketing 🙅 They might give you a tiny metabolic boost but nothing that outperforms a 300 calorie food deficit. Save your money. The "fat burning stack" is: calorie deficit + high protein + weight training + 8k steps daily + good sleep. That's it — proven, free, and works every time.`;

// Sleep & recovery
if (m.match(/sleep|can'?t sleep|insomnia|rest/)) return `Sleep is literally your most anabolic tool ${name} 😴 Growth hormone peaks during deep sleep — that's when muscle is built and fat is burned. Aim for 7-9 hours. Tips: same sleep/wake time daily, no screens 30 min before bed, room cool and dark, magnesium glycinate 300mg before bed helps a lot. Poor sleep = slower gains, worse fat loss, higher cortisol. Prioritise it like training.`;

if (m.match(/sore|soreness|doms|recover|recovery/)) return `Soreness (DOMS) is normal ${name} especially for new exercises 💪 To recover faster: eat enough protein, sleep 8 hours, stay hydrated, do light movement (walk, stretch) — NOT rest. A 10 min foam roll on sore areas helps a lot. You can train a muscle when it's still slightly sore — you don't need to wait until 100%. The soreness usually disappears mid-workout anyway!`;

if (m.match(/overtraining|burn out|burnout|too much/)) return `Overtraining is real ${name} — signs include: constant fatigue, strength going down, poor sleep, low motivation, getting sick often 🚩 Fix: take a full deload week (train at 50% volume and intensity), sleep 9 hours, eat at maintenance, and reassess. Most people aren't actually overtraining — they're under-recovering. Food and sleep fix it 90% of the time.`;

// Cardio
if (m.match(/cardio|how much cardio|should i do cardio/)) return `${goal === "weightloss" ? `For fat loss ${name}, cardio is a useful tool but diet does the heavy lifting 🏃` : goal === "endurance" ? `Cardio is your bread and butter ${name} 🏃` : `Cardio won't hurt your gains ${name} if done right 🏃`}\n\nRecommendation for ${goalLabel}:\n• 3-4x cardio sessions/week\n• Mix: 2x steady-state (30-45 min walk/jog) + 1-2x HIIT (20 min)\n• HIIT: 30s hard, 60s rest, repeat 8-10x\n• Keep heart rate 120-140 BPM for fat burning zone\n\nBest time: morning fasted or post-workout. Don't skip leg day for cardio!`;

if (m.match(/walk|walking|steps/)) return `Walking is massively underrated ${name} 🚶 10,000 steps burns ~400-500 kcal daily without touching your recovery or appetite much. For ${goalLabel}, getting 8-10k steps is one of the highest ROI habits you can build. Morning walks are especially good — natural light helps set your circadian rhythm for better sleep at night. Get a cheap step counter and start tracking!`;

if (m.match(/hiit|interval/)) return `HIIT is brutal but efficient ${name} ⚡ Classic protocol: 30s all-out effort, 60s rest, 8-10 rounds (20 min total). Can be sprints, bike, burpees, jump rope — whatever gets your heart rate to 85-95% max. Benefits: burns fat, improves VO2 max, done in 20 min. Do max 2-3x per week — it's taxing on the nervous system. Don't do it every day or recovery tanks.`;

// Muscle groups
if (m.match(/chest|bench press|pec/)) return `Chest training for ${goalLabel} ${name} 💪\n\nTop exercises:\n🏆 Flat Bench Press (4x6-8) — overall mass\n📈 Incline DB Press (3x10) — upper chest\n🔀 Cable Flyes (3x12-15) — stretch & squeeze\n💎 Weighted Dips — lower chest & triceps\n\nKey tips: feel the stretch at the bottom, squeeze hard at the top. Most guys use too much weight and lose the mind-muscle connection. ${goal === "muscle" ? "Train chest 2x/week." : "Train chest 1-2x/week."}`;

if (m.match(/back|lats|lat|rhomboid|trap/)) return `Back training ${name} — the most underrated muscle group 🏋️\n\nTop exercises:\n🔝 Pull-Ups or Lat Pulldown (4x8) — width\n🚣 Barbell Rows (4x8) — thickness\n💪 Deadlifts (3x5) — overall strength\n🎯 Face Pulls (3x15) — rear delts & posture\n\nFocus on driving your elbows down and back — not pulling with your biceps. A strong back improves posture, prevents injury, and makes your waist look smaller. Train it ${goal === "muscle" ? "2x/week" : "1-2x/week"}.`;

if (m.match(/leg|legs|quad|hamstring|glute|squat/)) return `Leg day is where most people shortchange themselves ${name} 🦵\n\nTop exercises:\n👑 Barbell Squat (4x6-8) — king of leg mass\n🔥 Romanian Deadlift (3x10) — hamstrings & glutes\n📦 Leg Press (3x12) — safe high volume\n🦵 Walking Lunges (3x12) — glute emphasis\n\nLegs are your biggest muscle group — training them releases the most testosterone and growth hormone. If your legs are lagging, train them twice a week. Don't neglect calves either!`;

if (m.match(/shoulder|delt|overhead press|lateral raise/)) return `Shoulder training ${name} 🏋️\n\nTop exercises:\n🏆 Overhead Press (4x6-8) — overall size\n↔️ Lateral Raises (4x15) — side delt width\n🔙 Rear Delt Flyes (3x15) — posture & balance\n💪 Face Pulls (3x15) — rotator cuff health\n\nMost people have overdeveloped front delts from pressing and underdeveloped side/rear delts. Prioritise laterals and rear delt work — that's what creates the 3D "cannonball" shoulder look. Lighter weight, high reps, feel the burn!`;

if (m.match(/arm|bicep|tricep|curl/)) return `Arms are a result of heavy compound work PLUS isolation ${name} 💪\n\nBiceps: Barbell Curl (3x10), Hammer Curl (3x12), Incline DB Curl (3x12)\nTriceps: Close-Grip Bench (3x10), Skull Crushers (3x12), Tricep Pushdown (3x15)\n\nKey: triceps are 2/3 of your arm — if you want bigger arms, prioritise triceps. Also, heavy rows and pull-ups build thick biceps better than curls alone. Train arms ${goal === "muscle" ? "2x/week directly" : "1x/week — compounds will do the rest"}.`;

if (m.match(/abs|core|six pack|stomach/)) return `Real talk on abs ${name} 🏋️\n\n6-pack is made in the kitchen — you already have abs, they're just under body fat. For ${goalLabel}:\n\n${goal === "weightloss" ? "Focus on your calorie deficit first — abs will show as you lose fat." : "Maintain a slight deficit or lean body fat % (under 15% for men, under 22% for women)."}\n\nBest core exercises: Plank, Hanging Leg Raises, Ab Wheel, Cable Crunches, Dead Bugs. Train core 2-3x/week. Compound lifts like squats and deadlifts already work your core hard!`;

// Form & technique
if (m.match(/form|technique|how to|proper/)) return `Great that you're asking about form ${name} — that's how you stay injury-free long term! 🙌 For any exercise: start lighter than you think, film yourself from the side occasionally, feel the target muscle working (not just moving weight from A to B), and never sacrifice range of motion for heavier weight. Which specific exercise do you want form tips on?`;

// Injury
if (m.match(/injury|injur|pain|hurt|sore knee|shoulder pain|back pain/)) return `Heads up ${name} — I can give general advice but for actual pain, see a physio 🙏 General rule: sharp or joint pain = stop immediately. Muscle soreness = usually fine to work through. For back pain: strengthen your core and glutes, stretch hip flexors, avoid rounding your lower back. For knee pain: check squat form, strengthen VMO (inner quad), reduce impact. For shoulder pain: prioritise rear delt and rotator cuff work, check bench press technique.`;

// Motivation
if (m.match(/motivat|lazy|can'?t be bothered|no energy|unmotivat|don'?t want to/)) return `${name}, motivation is a feeling — discipline is a skill 🔥 Feelings come and go, skills don't. The secret: lower the bar. Don't think "I need to do a full workout." Think "I'll just put on my shoes and do 10 minutes." Once you start, you'll almost always keep going. Every elite athlete has days they don't want to train. The difference is they do it anyway. Future you is counting on right now you. Let's go!`;

// Progress / plateau
if (m.match(/plateau|stuck|not progress|not seeing result|no result/)) return `Plateaus are normal ${name} — they mean your body has adapted, which is a sign you've been consistent! 💪 To break through:\n\n1. Add progressive overload (more weight, reps, or sets)\n2. Check your calories — are you actually eating enough/little for your goal?\n3. Deload for 1 week (50% volume) then come back stronger\n4. Change exercise order or try new variations\n5. Audit sleep — even 1 hour less tanks performance\n\nWhich area feels most stuck?`;

// Fasting / intermittent fasting
if (m.match(/fast|intermittent fast|if|16.?8|fasting/)) return `Intermittent fasting works for fat loss ${name} — but only because it helps some people eat less overall 📅 16:8 (eat in an 8-hour window) is popular. For ${goalLabel}: it's fine if you enjoy it and hit your ${protein}g protein. Downsides: harder to eat enough for muscle building, can feel weak during training. Try it for 2 weeks and see how you feel — if it works for your lifestyle, stick with it. If not, regular meal timing works just as well.`;

// Water / hydration
if (m.match(/water|hydrat|drink/)) return `Hydration is a game-changer ${name} 💧 Aim for 35ml per kg of bodyweight — that's about ${Math.round(kg * 35 / 1000 * 10) / 10}L for you daily. During training, drink 500ml-1L per hour. Signs you're dehydrated: headaches, poor pumps, brain fog, low energy. Even 2% dehydration drops performance noticeably. Add electrolytes (sodium, potassium) if you sweat a lot. Start your morning with a big glass of water before coffee!`;

// Beginner questions
if (m.match(/beginner|start|new to|just start|where do i start|how do i start/)) return `Welcome to the journey ${name} 🙌 Best advice for beginners:\n\n1. Pick a simple 3-day program (push/pull/legs or full body)\n2. Learn compound lifts first: Squat, Deadlift, Bench, Row, Overhead Press\n3. Eat enough protein (${protein}g/day for you)\n4. Sleep 7-9 hours\n5. Be consistent for 3 months before changing anything\n\nYou'll make the fastest gains of your life in the first 6-12 months — beginner gains are real. Don't overthink it, just start and stay consistent!`;

// Split / how many days
if (m.match(/how many days|how often|training split|program|routine|workout plan/)) return `For ${goalLabel} at ${level} level ${name}, here's what I'd recommend 📅\n\n${level === "beginner" ? "3 days/week — Full Body (Mon/Wed/Fri). Best for beginners — hits everything twice+ per week, gives recovery time, builds habit." : level === "intermediate" ? "4 days/week — Upper/Lower split or Push/Pull/Legs. Enough volume for muscle growth with good recovery." : "5-6 days/week — Push/Pull/Legs x2 or specialised split. High frequency, high volume for advanced growth."}\n\nConsistency beats the perfect program every time. The best split is the one you actually stick to!`;

// Rest days
if (m.match(/rest day|day off|how much rest|off day/)) return `Rest days are where the gains are made ${name} — not in the gym 😴 Muscles grow during recovery, not during training. ${level === "beginner" ? "3-4 rest days/week is ideal for you right now." : level === "intermediate" ? "2-3 rest days/week works well." : "1-2 rest days/week, with at least one full rest."} On rest days: light walking, stretching, foam rolling, good food and sleep. Don't feel guilty — resting IS training.`;

// Cutting / bulking phases
if (m.match(/should i cut|should i bulk|cut or bulk|bulk or cut/)) return `Great question ${name}! Here's how to decide 🤔\n\n${(goal === "muscle") ? `Since your goal is muscle: Bulk if body fat is below 15% (men) / 25% (women). Cut if above that — you'll see better muscle definition and it's healthier long term. Ideally: lean bulk for 3-4 months, mini cut for 6-8 weeks, repeat.` : goal === "weightloss" ? `Since your goal is fat loss: You're in cut mode! Focus on your ${calories} kcal target with ${protein}g protein to preserve muscle while losing fat.` : `For maintenance: you're in a good spot — focus on body recomposition (build muscle while keeping fat stable) by hitting protein and training hard.`}`;

// General fallback — but actually reads the question
return `Good question ${name}! 💙 I want to give you the most useful answer — based on your ${goalLabel} goal at ${w}${unit}: focus on progressive overload in your training, hit ${protein}g protein daily, and prioritise sleep. Those three things drive 90% of results. Can you give me a bit more detail on what you're asking? I want to make sure I nail the answer for your specific situation! 🎯`;
```

};

const sendMessage = async () => {
if (!input.trim() || loading) return;
const userMsg = input.trim();
setInput(””);
setMessages(m => […m, { role: “user”, text: userMsg }]);
setLoading(true);
await new Promise(r => setTimeout(r, 700 + Math.random() * 500));
const reply = getSmartReply(userMsg, user);
setMessages(m => […m, { role: “assistant”, text: reply }]);
setLoading(false);
};

const toggleCheck = (key) => setChecked(c => ({ …c, [key]: !c[key] }));

// Save today’s session to history when user finishes
const finishWorkout = () => {
const plan = adaptedPlan || workoutPlans[user?.goal]?.[level] || workoutPlans.muscle[level];
const all = […plan, …customExercises];
const completedExercises = all.filter((_, i) => checked[`ex-${level}-${i}`]);
if (completedExercises.length === 0) return;
const session = {
date: new Date().toLocaleDateString(“en-GB”, { weekday: “short”, day: “numeric”, month: “short” }),
rawDate: new Date().toDateString(),
level,
completed: completedExercises.map(e => ({ name: e.name, sets: e.sets, reps: e.reps })),
total: all.length,
};
const newHistory = […workoutHistory, session];
setWorkoutHistory(newHistory);
setChecked({});
// Trigger AI adaptation after saving
adaptWorkoutFromHistory(newHistory, level, user);
};

const addCustomExercise = () => {
if (!newEx.name.trim() || !newEx.sets) return;
setCustomExercises(prev => […prev, { …newEx, emoji: “🎯”, custom: true }]);
setNewEx({ name: “”, sets: “”, reps: “”, muscle: “” });
setShowAddExercise(false);
};

if (!user) return <Onboarding onComplete={handleOnboardingComplete} />;

const basePlan = adaptedPlan || workoutPlans[user?.goal]?.[level] || workoutPlans.muscle[level];
const allExercises = […basePlan, …customExercises];

return (
<div style={{ fontFamily: “‘DM Sans’, sans-serif”, minHeight: “100vh”, background: “#060810”, color: “#e8eef8” }}>
<style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Bebas+Neue&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; } ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #060810; } ::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 4px; } .tab-btn { background: none; border: none; cursor: pointer; padding: 9px 15px; border-radius: 30px; font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500; transition: all 0.2s; color: #3a4a6a; white-space: nowrap; } .tab-btn.active { background: #3b82f6; color: #fff; } .tab-btn:hover:not(.active) { color: #e8eef8; background: #0e1220; } .card { background: #0d1120; border: 1px solid #1a2540; border-radius: 16px; padding: 20px; } .send-btn { background: #3b82f6; border: none; border-radius: 12px; padding: 12px 20px; color: white; cursor: pointer; font-size: 18px; transition: transform 0.15s, background 0.15s; flex-shrink: 0; } .send-btn:hover { background: #2563eb; transform: scale(1.05); } .send-btn:disabled { background: #1a2540; cursor: not-allowed; transform: none; } .msg-bubble { max-width: 80%; padding: 12px 16px; border-radius: 16px; font-size: 14px; line-height: 1.6; animation: fadeUp 0.25s ease; } @keyframes fadeUp { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } } .seg-btn { background: #0e1220; border: 1.5px solid #1a2540; border-radius: 10px; padding: 8px 16px; color: #3a4a6a; cursor: pointer; font-family: 'DM Sans',sans-serif; font-size: 13px; font-weight: 500; transition: all 0.2s; } .seg-btn.active { border-color: #3b82f6; color: #3b82f6; background: #0d1a35; } .check-row { display: flex; align-items: center; gap: 12px; padding: 13px 0; border-bottom: 1px solid #1a2540; transition: opacity 0.2s; } .check-row:last-child { border-bottom: none; } .check-box { width: 22px; height: 22px; border-radius: 6px; border: 2px solid #1a2540; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: all 0.2s; cursor: pointer; } .check-box.done { background: #3b82f6; border-color: #3b82f6; } .chat-input { background: #0e1220; border: 1.5px solid #1a2540; border-radius: 14px; padding: 13px 16px; color: #e8eef8; font-family: 'DM Sans',sans-serif; font-size: 14px; width: 100%; outline: none; transition: border 0.2s; } .chat-input:focus { border-color: #3b82f6; } .chat-input::placeholder { color: #1e2a40; } .progress-bar { height: 6px; background: #1a2540; border-radius: 3px; overflow: hidden; } .progress-fill { height: 100%; background: linear-gradient(90deg, #1d4ed8, #60a5fa); border-radius: 3px; } .meal-row { display: flex; justify-content: space-between; align-items: center; padding: 13px 0; border-bottom: 1px solid #1a2540; } .meal-row:last-child { border-bottom: none; } .typing-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: #3b82f6; animation: bounce 1s infinite; margin: 0 2px; } .typing-dot:nth-child(2) { animation-delay: 0.15s; } .typing-dot:nth-child(3) { animation-delay: 0.3s; } @keyframes bounce { 0%,80%,100% { transform: translateY(0); } 40% { transform: translateY(-5px); } } .ex-input { background: #060810; border: 1.5px solid #1a2540; border-radius: 10px; padding: 10px 13px; color: #e8eef8; font-family: 'DM Sans',sans-serif; font-size: 14px; outline: none; width: 100%; transition: border 0.2s; } .ex-input:focus { border-color: #3b82f6; } .ex-input::placeholder { color: #1e2a40; } .quick-q { background: #0e1220; border: 1px solid #1a2540; border-radius: 20px; padding: 6px 13px; color: #3a4a6a; font-size: 12px; cursor: pointer; font-family: 'DM Sans',sans-serif; transition: all 0.2s; white-space: nowrap; } .quick-q:hover { border-color: #3b82f6; color: #60a5fa; } .del-btn { background: none; border: none; color: #2a3a5a; cursor: pointer; font-size: 15px; padding: 4px 6px; transition: color 0.2s; flex-shrink: 0; } .del-btn:hover { color: #ef4444; }`}</style>

```
  {/* Header */}
  <div style={{ padding: "18px 22px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <div>
      <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, letterSpacing: 2, color: "#e8eef8", lineHeight: 1 }}>STRIDE</div>
      <div style={{ fontSize: 11, color: "#2a3a5a", letterSpacing: 1 }}>Fitness · AI</div>
    </div>
    <div style={{ textAlign: "right" }}>
      <div style={{ fontSize: 13, color: "#e8eef8", fontWeight: 600 }}>Hey {user.name} 👋</div>
      <div style={{ fontSize: 11, color: "#2a3a5a" }}>{user.weight} {user.unit} · {ONBOARDING_GOALS.find(g => g.id === user.goal)?.label}</div>
    </div>
  </div>

  {/* Tabs */}
  <div style={{ display: "flex", gap: 4, padding: "14px 18px", overflowX: "auto" }}>
    {TABS.map(t => (
      <button key={t} className={`tab-btn ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>{t}</button>
    ))}
  </div>

  <div style={{ padding: "0 22px 40px" }}>

    {/* ── DASHBOARD ── */}
    {activeTab === "Dashboard" && (() => {
      const today = new Date().toDateString();
      const PROTEIN_GOALS = { weightloss: 140, muscle: 200, maintenance: 160 };
      const CAL_GOALS = { weightloss: 1800, muscle: 2900, maintenance: 2200 };
      const calGoal = CAL_GOALS[goal] || 2200;
      const proteinGoal = PROTEIN_GOALS[goal] || 160;
      const calsLogged = foodLog.reduce((a, f) => a + Number(f.calories || 0), 0);
      const proteinLogged = foodLog.reduce((a, f) => a + Number(f.protein || 0), 0);
      const weekStart = new Date(); weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      const workoutsThisWeek = workoutHistory.filter(s => new Date(s.rawDate) >= weekStart).length;
      // Streak: count consecutive days with a workout
      const sortedDates = [...new Set(workoutHistory.map(s => s.rawDate))].sort((a,b) => new Date(b)-new Date(a));
      let streak = 0;
      for (let i = 0; i < sortedDates.length; i++) {
        const expected = new Date(); expected.setDate(expected.getDate() - i);
        if (sortedDates[i] === expected.toDateString()) streak++; else break;
      }
      const caloriesPct = calGoal > 0 ? Math.min(100, Math.round((calsLogged / calGoal) * 100)) : 0;
      const proteinPct = proteinGoal > 0 ? Math.min(100, Math.round((proteinLogged / proteinGoal) * 100)) : 0;
      const dateStr = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

      return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 18, letterSpacing: 1, color: "#1e2a40" }}>{dateStr}</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            {label:"Workouts",value: workoutsThisWeek,unit:"this week",icon:"🏃"},
            {label:"Calories Logged",value: calsLogged,unit:"kcal",icon:"🔥"},
            {label:"Protein Goal",value: proteinPct,unit:"% hit",icon:"🥩"},
            {label:"Streak",value: streak,unit:"days",icon:"⚡"}
          ].map(s => (
            <div key={s.label} style={{ background: "#0d1120", border: "1px solid #1a2540", borderRadius: 16, padding: 16, display: "flex", flexDirection: "column", gap: 5 }}>
              <div style={{ fontSize: 20 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 26, color: "#3b82f6", letterSpacing: 1 }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#1e2a40" }}>{s.unit}</div>
              <div style={{ fontSize: 11, color: "#3a4a6a" }}>{s.label}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <div style={{ fontFamily: "'Bebas Neue'", fontSize: 16, letterSpacing: 1, marginBottom: 14 }}>TODAY'S PROGRESS</div>
          {[
            {label:"Calories",pct: caloriesPct, detail: `${calsLogged} / ${calGoal} kcal`},
            {label:"Protein",pct: proteinPct, detail: `${proteinLogged}g / ${proteinGoal}g`},
            {label:"Workouts",pct: Math.min(100, workoutsThisWeek * 25), detail: `${workoutsThisWeek} sessions`},
            {label:"Streak",pct: Math.min(100, streak * 14), detail: `${streak} days`},
          ].map(p => (
            <div key={p.label} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                <span style={{ color: "#3a4a6a" }}>{p.label}</span>
                <span style={{ color: p.pct > 0 ? "#3b82f6" : "#1e2a40", fontWeight: 600 }}>{p.detail}</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${p.pct}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="card" style={{ background: "#090f1e", borderColor: "#1a3060" }}>
          <div style={{ fontSize: 11, color: "#3b82f6", fontWeight: 600, marginBottom: 6 }}>🤖 AI COACH TIP</div>
          <div style={{ fontSize: 13, color: "#6a84aa", lineHeight: 1.65 }}>
            {calsLogged === 0 && proteinLogged === 0
              ? `Welcome back ${user.name}! Log your first meal in Nutrition to start tracking your macros today. 💙`
              : proteinPct < 50
              ? `You're only at ${proteinPct}% of your protein goal. Try adding a high-protein snack to hit your ${proteinGoal}g target today!`
              : `Great progress ${user.name}! You're at ${proteinPct}% of your protein goal. Keep it up 💪`}
          </div>
        </div>
      </div>
      );
    })()}

    {/* ── WORKOUTS ── */}
    {activeTab === "Workouts" && (() => {
      const todayDone = workoutHistory.some(s => s.rawDate === new Date().toDateString());
      const todaySession = workoutHistory.find(s => s.rawDate === new Date().toDateString());

      if (todayDone) return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Completion card */}
          <div className="card" style={{ background: "linear-gradient(135deg, #060f22, #0d1a35)", borderColor: "#1e3a6a", textAlign: "center", padding: "36px 24px" }}>
            <div style={{ fontSize: 56, marginBottom: 12 }}>🏆</div>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 24, letterSpacing: 2, color: "#e8eef8", marginBottom: 6 }}>WORKOUT COMPLETE!</div>
            <div style={{ fontSize: 14, color: "#60a5fa", marginBottom: 20 }}>You crushed today's session. Rest up and come back stronger tomorrow 💙</div>
            <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
              <div>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: "#3b82f6" }}>{todaySession?.completed?.length || 0}</div>
                <div style={{ fontSize: 11, color: "#2a3a5a" }}>exercises done</div>
              </div>
              <div style={{ width: 1, background: "#1a2540" }} />
              <div>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: "#3b82f6" }}>{workoutHistory.filter(s => {
                  const d = new Date(s.rawDate); const now = new Date();
                  const weekStart = new Date(now); weekStart.setDate(now.getDate() - now.getDay());
                  return d >= weekStart;
                }).length}</div>
                <div style={{ fontSize: 11, color: "#2a3a5a" }}>sessions this week</div>
              </div>
              <div style={{ width: 1, background: "#1a2540" }} />
              <div>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: "#3b82f6" }}>{workoutHistory.length}</div>
                <div style={{ fontSize: 11, color: "#2a3a5a" }}>total sessions</div>
              </div>
            </div>
          </div>
          {/* What they did */}
          {todaySession?.completed?.length > 0 && (
            <div className="card">
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 1, marginBottom: 12 }}>TODAY'S EXERCISES</div>
              {todaySession.completed.map((ex, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < todaySession.completed.length - 1 ? "1px solid #1a2540" : "none" }}>
                  <div style={{ fontSize: 13, color: "#60a5fa" }}>✓ {ex.name}</div>
                  <div style={{ fontSize: 12, color: "#2a3a5a" }}>{ex.sets} sets × {ex.reps}</div>
                </div>
              ))}
            </div>
          )}
          {/* Recent history */}
          {workoutHistory.length > 1 && (
            <div className="card">
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 1, marginBottom: 12 }}>RECENT SESSIONS</div>
              {workoutHistory.slice(-5).reverse().slice(1).map((s, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 3 ? "1px solid #1a2540" : "none" }}>
                  <div>
                    <div style={{ fontSize: 13, color: "#e8eef8", fontWeight: 500 }}>{s.date}</div>
                    <div style={{ fontSize: 11, color: "#2a3a5a", marginTop: 2 }}>{s.completed.map(e => e.name).join(", ")}</div>
                  </div>
                  <div style={{ fontSize: 13, color: "#3b82f6", fontWeight: 600 }}>{s.completed.length}/{s.total}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      );

      return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["beginner","intermediate","advanced"].map(l => (
            <button key={l} className={`seg-btn ${level === l ? "active" : ""}`} onClick={() => setLevel(l)}>
              {l.charAt(0).toUpperCase()+l.slice(1)}
            </button>
          ))}
        </div>

        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 16, letterSpacing: 1 }}>TODAY'S WORKOUT</div>
            <span style={{ fontSize: 11, color: "#3b82f6", background: "#0d1a35", border: "1px solid #1e3a6a", borderRadius: 20, padding: "3px 10px", fontWeight: 600 }}>
              {ONBOARDING_GOALS.find(g => g.id === user.goal)?.emoji} {ONBOARDING_GOALS.find(g => g.id === user.goal)?.label}
            </span>
          </div>
          <div style={{ fontSize: 12, color: "#1e2a40", marginBottom: 14 }}>Tap to mark complete</div>
          {allExercises.map((ex, i) => {
            const key = `ex-${level}-${i}`;
            const done = checked[key];
            return (
              <div key={key} className="check-row" style={{ opacity: done ? 0.35 : 1 }}>
                <div className={`check-box ${done ? "done" : ""}`} onClick={() => toggleCheck(key)}>
                  {done && <span style={{ color: "white", fontSize: 11, fontWeight: 700 }}>✓</span>}
                </div>
                <div style={{ flex: 1, cursor: "pointer" }} onClick={() => toggleCheck(key)}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: done ? "#1e2a40" : "#e8eef8", textDecoration: done ? "line-through" : "none", display: "flex", alignItems: "center", gap: 6 }}>
                    {ex.emoji} {ex.name}
                    {ex.custom && <span style={{ fontSize: 10, color: "#3b82f6", background: "#0d1a35", padding: "2px 8px", borderRadius: 10, fontWeight: 600 }}>custom</span>}
                  </div>
                  <div style={{ fontSize: 12, color: "#1e2a40", marginTop: 2 }}>
                    {ex.sets} sets{ex.reps ? ` × ${ex.reps}` : ""}{ex.muscle ? ` — ${ex.muscle}` : ""}
                  </div>
                </div>
                {ex.custom && (
                  <button className="del-btn" onClick={() => setCustomExercises(prev => prev.filter((_, ci) => ci !== i - (workoutPlans[user?.goal]?.[level] || workoutPlans.muscle[level]).length))}>✕</button>
                )}
              </div>
            );
          })}
        </div>

        {/* Add custom exercise form */}
        {showAddExercise ? (
          <div className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 1, color: "#3b82f6" }}>ADD YOUR EXERCISE</div>
            <input className="ex-input" placeholder="Exercise name (e.g. Cable Fly)" value={newEx.name} onChange={e => setNewEx({...newEx, name: e.target.value})} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <input className="ex-input" placeholder="Sets (e.g. 4)" type="number" value={newEx.sets} onChange={e => setNewEx({...newEx, sets: e.target.value})} />
              <input className="ex-input" placeholder="Reps (e.g. 12)" value={newEx.reps} onChange={e => setNewEx({...newEx, reps: e.target.value})} />
            </div>
            <input className="ex-input" placeholder="Muscle group (e.g. Back)" value={newEx.muscle} onChange={e => setNewEx({...newEx, muscle: e.target.value})} />
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={addCustomExercise} disabled={!newEx.name.trim() || !newEx.sets} style={{ flex: 1, background: !newEx.name.trim() || !newEx.sets ? "#1a2540" : "#3b82f6", border: "none", borderRadius: 10, padding: "11px", color: !newEx.name.trim() || !newEx.sets ? "#3a4a6a" : "white", fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 600, cursor: !newEx.name.trim() || !newEx.sets ? "not-allowed" : "pointer", transition: "background 0.2s" }}>
                Add Exercise
              </button>
              <button onClick={() => { setShowAddExercise(false); setNewEx({ name: "", sets: "", reps: "", muscle: "" }); }} style={{ background: "#0e1220", border: "1.5px solid #1a2540", borderRadius: 10, padding: "11px 18px", color: "#3a4a6a", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: 14 }}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowAddExercise(true)} style={{ background: "#090f1e", border: "1.5px dashed #1a3060", borderRadius: 14, padding: 14, color: "#3b82f6", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            + Add Your Own Exercise
          </button>
        )}

        {/* Adaptive plan banner */}
        {adaptedPlan && (
          <div className="card" style={{ background: "#090f1e", borderColor: "#1a3060", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 18 }}>🤖</span>
            <div>
              <div style={{ fontSize: 12, color: "#3b82f6", fontWeight: 600 }}>AI-ADAPTED PLAN</div>
              <div style={{ fontSize: 12, color: "#4a5a7a" }}>Adjusted based on your last {workoutHistory.length} session{workoutHistory.length !== 1 ? "s" : ""}</div>
            </div>
            <button onClick={() => setAdaptedPlan(null)} style={{ marginLeft: "auto", background: "none", border: "none", color: "#2a3a5a", cursor: "pointer", fontSize: 13 }}>Reset</button>
          </div>
        )}
        {adaptingWorkout && (
          <div className="card" style={{ background: "#090f1e", borderColor: "#1a3060", textAlign: "center", fontSize: 13, color: "#3b82f6" }}>
            🤖 Adapting your plan based on history...
          </div>
        )}

        <div style={{ display: "flex", gap: 10 }}>
          {[{label:"done",value:Object.values(checked).filter(Boolean).length,color:"#3b82f6"},{label:"sessions",value:workoutHistory.length,color:"#60a5fa"},{label:"kcal",value:"0",color:"#93c5fd"}].map(s => (
            <div key={s.label} className="card" style={{ flex: 1, textAlign: "center", padding: "14px 8px" }}>
              <div style={{ fontFamily: "'Bebas Neue'", fontSize: 24, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "#1e2a40" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Finish workout button */}
        {Object.values(checked).some(Boolean) && (
          <button onClick={finishWorkout} style={{ background: "linear-gradient(135deg, #1d4ed8, #3b82f6)", border: "none", borderRadius: 14, padding: "14px", color: "white", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", width: "100%" }}>
            ✅ Finish Workout & Save Progress
          </button>
        )}

        {/* Workout history */}
        {workoutHistory.length > 0 && (
          <div className="card">
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: 15, letterSpacing: 1, marginBottom: 12 }}>RECENT SESSIONS</div>
            {workoutHistory.slice(-5).reverse().map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < Math.min(workoutHistory.length, 5) - 1 ? "1px solid #1a2540" : "none" }}>
                <div>
                  <div style={{ fontSize: 13, color: "#e8eef8", fontWeight: 500 }}>{s.date}</div>
                  <div style={{ fontSize: 11, color: "#2a3a5a", marginTop: 2 }}>{s.completed.map(e => e.name).join(", ")}</div>
                </div>
                <div style={{ fontSize: 13, color: s.completed.length >= s.total * 0.8 ? "#3b82f6" : "#4a5a7a", fontWeight: 600, flexShrink: 0, marginLeft: 10 }}>
                  {s.completed.length}/{s.total}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      );
    })()}

    {/* ── NUTRITION ── */}
    {activeTab === "Nutrition" && (
      <NutritionTab user={user} goal={goal} setGoal={setGoal} mealPlans={mealPlans} foodLog={foodLog} setFoodLog={setFoodLog} />
    )}

    {/* ── AI COACH ── */}
    {activeTab === "AI Coach" && messages && (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 11, color: "#1e2a40" }}>STRIDE AI Coach · Ask me anything</div>
        <div ref={chatRef} style={{ height: 390, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10, padding: "4px 0" }}>
          {messages.map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              {m.role === "assistant" && (
                <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #1d4ed8, #60a5fa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, marginRight: 8, flexShrink: 0, alignSelf: "flex-end" }}>💙</div>
              )}
              <div className="msg-bubble" style={{
                background: m.role === "user" ? "#1d4ed8" : "#0d1120",
                color: m.role === "user" ? "white" : "#8aa0c0",
                borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                border: m.role === "assistant" ? "1px solid #1a2540" : "none",
              }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg, #1d4ed8, #60a5fa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>💙</div>
              <div className="card" style={{ padding: "12px 16px" }}>
                <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
              </div>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <input className="chat-input" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMessage()} placeholder="Ask about workouts, nutrition, recovery..." />
          <button className="send-btn" onClick={sendMessage} disabled={loading || !input.trim()}>→</button>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {["Build a meal plan", "Best exercises for my goal", "How to recover faster", "Set my macros"].map(q => (
            <button key={q} className="quick-q" onClick={() => setInput(q)}>{q}</button>
          ))}
        </div>
      </div>
    )}
  </div>
</div>
```

);
}
