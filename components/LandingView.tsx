"use client";

import { useState } from "react";

const SAMPLE_JD = `Software Engineer, AI Products — Vercel
San Francisco, CA (Remote-friendly) · Full-time

About the Role
We're looking for a software engineer to join our AI Products team. You'll build user-facing features powered by AI, working at the intersection of frontend engineering and machine learning systems.

Responsibilities
• Design, build, and ship AI-powered features in the Vercel platform
• Work closely with product and design to define the user experience
• Write clean, maintainable TypeScript/React code
• Contribute to our internal AI tooling and evaluation frameworks
• Participate in code reviews and help define technical standards

Requirements
• 2+ years of production experience with React and TypeScript
• Experience with AI APIs (OpenAI, Anthropic, etc.) and streaming responses
• Strong product intuition — you care deeply about UX
• Experience with Next.js is a strong plus
• Ability to own features end-to-end, from design to deployment

Nice to Have
• Experience with LLM fine-tuning or RAG architectures
• Contributions to open-source projects
• Background in developer tools or infrastructure

Compensation: $140,000 – $180,000 USD + equity
Benefits: Health, dental, vision, 401k, remote-friendly`;

interface LandingViewProps {
  onAnalyze: (jd: string) => void;
}

export default function LandingView({ onAnalyze }: LandingViewProps) {
  const [jobDescription, setJobDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!jobDescription.trim() || isLoading) return;
    setIsLoading(true);
    await onAnalyze(jobDescription.trim());
    setIsLoading(false);
  };

  const handleExample = () => {
    setJobDescription(SAMPLE_JD);
  };

  const charCount = jobDescription.length;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              🎯
            </div>
            <span className="text-white font-semibold text-lg">
              Job Application Copilot
            </span>
          </div>
          <div className="text-slate-400 text-sm">
            Powered by Claude
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-2xl w-full">
          {/* Title */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
              From job description to{" "}
              <span className="text-indigo-400">application package</span>
              <br />in seconds.
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Paste any job description and get company research, role analysis,
              tailored talking points, interview prep, salary intel, and an
              application checklist — all personalized to your background.
            </p>
          </div>

          {/* Input card */}
          <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
            {/* Textarea */}
            <div className="p-4">
              <label className="block text-slate-400 text-xs font-medium uppercase tracking-wider mb-2 px-1">
                Paste job description
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job description here — title, company, responsibilities, requirements, compensation... the more detail, the better the analysis."
                className="w-full h-64 bg-slate-950 text-slate-100 placeholder-slate-600 rounded-xl p-4 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 border border-slate-800 focus:border-transparent transition-all"
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                    handleSubmit();
                  }
                }}
              />
              <div className="flex justify-between items-center mt-2 px-1">
                <span className="text-slate-600 text-xs">
                  {charCount > 0 ? `${charCount.toLocaleString()} characters` : ""}
                </span>
                <span className="text-slate-600 text-xs">⌘↵ to analyze</span>
              </div>
            </div>

            {/* Actions */}
            <div className="px-4 pb-4 flex gap-3">
              <button
                onClick={handleExample}
                className="flex-none px-4 py-2.5 text-sm text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700"
              >
                Load example JD
              </button>
              <button
                onClick={handleSubmit}
                disabled={!jobDescription.trim() || isLoading}
                className="flex-1 px-6 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <span>✨</span>
                    Analyze Job
                  </>
                )}
              </button>
            </div>
          </div>

          {/* What you get */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { icon: "🔍", label: "Company Research" },
              { icon: "📋", label: "Role Analysis" },
              { icon: "💬", label: "Talking Points" },
              { icon: "🎤", label: "Interview Prep" },
              { icon: "💰", label: "Salary Intel" },
              { icon: "✅", label: "App Checklist" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 px-4 py-3 bg-slate-900 border border-slate-800 rounded-xl"
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-slate-300 text-sm font-medium">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-4">
        <div className="max-w-4xl mx-auto text-center text-slate-600 text-xs">
          Built by Harrison ·{" "}
          <a
            href="https://dudleyrode.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-slate-300 transition-colors"
          >
            dudleyrode.com
          </a>
        </div>
      </footer>
    </div>
  );
}
