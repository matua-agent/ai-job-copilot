"use client";

import { useState, useCallback } from "react";
import type { Section, SectionData } from "@/app/page";
import MarkdownContent from "@/components/MarkdownContent";

interface Tab {
  id: Section;
  label: string;
  icon: string;
  shortLabel: string;
}

interface ContentPanelProps {
  section: Section;
  data: SectionData;
  tab: Tab;
  onRetry: () => void;
  jobDescription: string;
}

export default function ContentPanel({
  section,
  data,
  tab,
  onRetry,
}: ContentPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!data.content) return;
    try {
      await navigator.clipboard.writeText(data.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  }, [data.content]);

  // Idle state
  if (data.status === "idle") {
    return (
      <div className="h-full flex items-center justify-center p-12">
        <div className="text-center max-w-sm">
          <div className="text-5xl mb-4">{tab.icon}</div>
          <h2 className="text-xl font-semibold text-slate-800 mb-2">
            {tab.label}
          </h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            Click the button below to generate this section using AI.
          </p>
          <button
            onClick={onRetry}
            className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-500 transition-colors"
          >
            Generate {tab.shortLabel}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      {/* Section header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="text-2xl">{tab.icon}</span>
            <h1 className="text-2xl font-bold text-slate-900">{tab.label}</h1>
            {data.status === "loading" && (
              <span className="flex items-center gap-1.5 text-indigo-600 text-sm font-medium">
                <span className="w-3.5 h-3.5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                Generating...
              </span>
            )}
            {data.status === "done" && (
              <span className="text-emerald-600 text-sm font-medium flex items-center gap-1">
                <span>✓</span> Done
              </span>
            )}
          </div>
          <p className="text-slate-500 text-sm">
            {getSectionSubtitle(section)}
          </p>
        </div>

        {/* Copy button */}
        {data.content && (data.status === "loading" || data.status === "done" || data.status === "error") && (
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border flex-shrink-0 ml-4 ${
              copied
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
            }`}
          >
            {copied ? (
              <>
                <span>✓</span>
                Copied!
              </>
            ) : (
              <>
                <span>📋</span>
                Copy
              </>
            )}
          </button>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-slate-100 mb-6" />

      {/* Error state */}
      {data.status === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-2 text-red-700 font-medium text-sm mb-1">
            <span>⚠️</span> Generation Failed
          </div>
          <p className="text-red-600 text-sm mb-3">
            Something went wrong. This could be a network issue or API timeout.
          </p>
          <button
            onClick={onRetry}
            className="px-4 py-1.5 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-500 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Content */}
      {data.content && (
        <div className="prose-content">
          <MarkdownContent content={data.content} />
        </div>
      )}

      {/* Loading skeleton when no content yet */}
      {data.status === "loading" && !data.content && (
        <div className="space-y-3 animate-pulse">
          <div className="h-4 bg-slate-100 rounded w-3/4" />
          <div className="h-4 bg-slate-100 rounded w-full" />
          <div className="h-4 bg-slate-100 rounded w-5/6" />
          <div className="h-4 bg-slate-100 rounded w-2/3" />
          <div className="h-4 bg-slate-100 rounded w-full" />
        </div>
      )}

      {/* Retry / regenerate */}
      {data.status === "done" && (
        <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={onRetry}
            className="text-slate-400 hover:text-slate-600 text-sm transition-colors flex items-center gap-1.5"
          >
            <span>↺</span>
            Regenerate
          </button>
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
              copied
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {copied ? "✓ Copied to clipboard" : "📋 Copy to clipboard"}
          </button>
        </div>
      )}
    </div>
  );
}

function getSectionSubtitle(section: Section): string {
  const subtitles: Record<Section, string> = {
    research: "Company overview, culture signals, tech stack, and key things to know",
    analysis: "Requirements breakdown, red flags, and how well the role matches your profile",
    "talking-points": "Personalized bullets connecting your background to this specific role",
    "interview-prep": "Likely questions with suggested answer angles for your background",
    salary: "Estimated compensation range and negotiation guidance",
    checklist: "Exactly what to customize before submitting your application",
  };
  return subtitles[section];
}
