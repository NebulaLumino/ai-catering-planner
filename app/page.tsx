"use client";
import { useState } from "react";
const STYLES = ["Corporate","Wedding","Birthday","Cocktail Party","Holiday Gala","Fundraiser","Graduation","Baby Shower","Conference","Festival"];
export default function CateringPlannerPage() {
  const [event, setEvent] = useState("");
  const [guests, setGuests] = useState("50");
  const [style, setStyle] = useState("Corporate");
  const [menu, setMenu] = useState("");
  const [budget, setBudget] = useState("per-person budget");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleGenerate = async () => {
    if (!event.trim()) { setError("Please enter an event description."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ event, guests, style, menu, budget }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3" style={{ color: "hsl(270, 70%, 60%)" }}>AI Catering Event Planner</h1>
          <p className="text-gray-400 text-lg">Generate a complete catering plan with staffing, equipment, timeline, and per-head cost breakdown</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Event Description *</label>
              <textarea value={event} onChange={(e) => setEvent(e.target.value)} placeholder="e.g. Outdoor summer wedding reception for 150 guests with Mediterranean menu..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Guest Count</label>
                <select value={guests} onChange={(e) => setGuests(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500">
                  {["10","25","50","75","100","150","200","300","500+"].map((g) => <option key={g} value={g}>{g} guests</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Event Style</label>
                <select value={style} onChange={(e) => setStyle(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500">
                  {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Menu (optional, one item per line)</label>
              <textarea value={menu} onChange={(e) => setMenu(e.target.value)} placeholder="e.g. Bruschetta, Grilled Salmon, Tiramisu..." rows={3} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500 resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Budget Hint</label>
              <input value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g. $75 per person" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500" />
            </div>
            <button onClick={handleGenerate} disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50" style={{ backgroundColor: "hsl(270, 70%, 60%)" }}>{loading ? "Planning..." : "Generate Catering Plan"}</button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
          </div>
          <div className="lg:col-span-2">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 min-h-[500px]">
              <h2 className="text-lg font-semibold text-gray-300 mb-4">Catering Plan</h2>
              {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: output.replace(/\n/g, "<br>") }} /> : <p className="text-gray-600 italic">Your catering plan will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
