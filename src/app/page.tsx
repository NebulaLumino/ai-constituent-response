"use client";

import { useState } from "react";

const ACCENT = "rose";

export default function ConstituentResponseGenerator() {
  const [form, setForm] = useState({
    concernType: "pothole",
    constituentName: "",
    caseDetails: "",
    agencyInvolved: "",
    actionTaken: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: [
            {
              role: "user",
              content: `You are a professional constituent services specialist for a government agency. Generate a complete constituent response package.\n\nCONCERN TYPE: ${form.concernType}\nCONSTITUENT NAME: ${form.constituentName}\nCASE DETAILS: ${form.caseDetails}\nAGENCY INVOLVED: ${form.agencyInvolved}\nACTION TAKEN: ${form.actionTaken}\n\nGenerate the following clearly labeled sections:\n1. RESPONSE LETTER TO CONSTITUENT (warm, professional letter addressed to the constituent acknowledging their concern, explaining what was done, and outlining next steps)\n2. CASE SUMMARY (internal case summary with case number placeholder, dates, key facts, involved parties, resolution status)\n3. RESOLUTION STEPS (numbered list of what has been done and what remains to resolve the issue)\n4. FOLLOW-UP TIMELINE (suggested follow-up schedule and deadlines for case closure)\n5. ESCALATION NOTE (internal note on when and how to escalate if the constituent is not satisfied or the issue is not resolved)\n\nUse warm but professional government communication tone. Be specific and actionable.`,
            },
          ],
          max_tokens: 2500,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.choices?.[0]?.message?.content || "No output received.");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const accentStyles: Record<string, { border: string; bg: string; text: string; heading: string; gradient: string }> = {
    rose: { border: "border-rose-500", bg: "bg-rose-500/10", text: "text-rose-300", heading: "text-rose-400", gradient: "linear-gradient(to right, #e11d48, #be123c)" },
    blue: { border: "border-blue-500", bg: "bg-blue-500/10", text: "text-blue-300", heading: "text-blue-400", gradient: "linear-gradient(to right, #2563eb, #1d4ed8)" },
    violet: { border: "border-violet-500", bg: "bg-violet-500/10", text: "text-violet-300", heading: "text-violet-400", gradient: "linear-gradient(to right, #7c3aed, #6d28d9)" },
    green: { border: "border-green-500", bg: "bg-green-500/10", text: "text-green-300", heading: "text-green-400", gradient: "linear-gradient(to right, #16a34a, #15803d)" },
    amber: { border: "border-amber-500", bg: "bg-amber-500/10", text: "text-amber-300", heading: "text-amber-400", gradient: "linear-gradient(to right, #d97706, #b45309)" },
    teal: { border: "border-teal-500", bg: "bg-teal-500/10", text: "text-teal-300", heading: "text-teal-400", gradient: "linear-gradient(to right, #0d9488, #0f766e)" },
    cyan: { border: "border-cyan-500", bg: "bg-cyan-500/10", text: "text-cyan-300", heading: "text-cyan-400", gradient: "linear-gradient(to right, #0891b2, #0e7490)" },
    orange: { border: "border-orange-500", bg: "bg-orange-500/10", text: "text-orange-300", heading: "text-orange-400", gradient: "linear-gradient(to right, #ea580c, #c2410c)" },
    pink: { border: "border-pink-500", bg: "bg-pink-500/10", text: "text-pink-300", heading: "text-pink-400", gradient: "linear-gradient(to right, #db2777, #be185d)" },
  };

  const s = accentStyles[ACCENT];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${s.heading} mb-2`}>
            📬 AI Constituent Services Response Letter Generator
          </h1>
          <p className="text-gray-400">
            Generate professional constituent response letters, case summaries, and
            resolution plans — powered by DeepSeek.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Concern Type</label>
              <select
                name="concernType"
                value={form.concernType}
                onChange={handleChange}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-rose-500"
              >
                <option value="pothole">Pothole / Road Repair</option>
                <option value="permit">Building / Zoning Permit</option>
                <option value="social-service">Social Services</option>
                <option value="trash">Trash / Sanitation</option>
                <option value="noise">Noise Complaint</option>
                <option value="water">Water / Utility Issue</option>
                <option value="housing">Housing / Code Enforcement</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Constituent Name</label>
              <input
                name="constituentName"
                value={form.constituentName}
                onChange={handleChange}
                placeholder="e.g., Maria Gonzalez"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Agency Involved</label>
              <input
                name="agencyInvolved"
                value={form.agencyInvolved}
                onChange={handleChange}
                placeholder="e.g., Department of Public Works"
                required
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Case Details</label>
            <textarea
              name="caseDetails"
              value={form.caseDetails}
              onChange={handleChange}
              placeholder="Describe the constituent's concern in detail — location, dates, description of the issue..."
              rows={4}
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-1">Action Taken So Far</label>
            <textarea
              name="actionTaken"
              value={form.actionTaken}
              onChange={handleChange}
              placeholder="Describe any steps already taken to address the concern..."
              rows={3}
              required
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ background: loading ? "#374151" : s.gradient }}
            className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Generating..." : "Generate Constituent Response Package"}
          </button>

          {error && (
            <div className="border border-red-500 bg-red-500/10 text-red-300 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}
        </form>

        {output && (
          <div className={`border ${s.border} ${s.bg} rounded-xl p-6`}>
            <h2 className={`text-xl font-bold ${s.heading} mb-4`}>Generated Output</h2>
            <pre className="whitespace-pre-wrap text-gray-200 text-sm font-mono leading-relaxed">
              {output}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
