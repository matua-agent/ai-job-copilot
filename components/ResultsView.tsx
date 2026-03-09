"use client";


import type { Section, AllSections } from "@/app/page";
import ContentPanel from "@/components/ContentPanel";

interface Tab {
  id: Section;
  label: string;
  icon: string;
  shortLabel: string;
}

const TABS: Tab[] = [
  { id: "research", label: "Company Research", icon: "🔍", shortLabel: "Research" },
  { id: "analysis", label: "Role Analysis", icon: "📋", shortLabel: "Analysis" },
  { id: "talking-points", label: "Talking Points", icon: "💬", shortLabel: "Talking Points" },
  { id: "interview-prep", label: "Interview Prep", icon: "🎤", shortLabel: "Interview" },
  { id: "salary", label: "Salary Intel", icon: "💰", shortLabel: "Salary" },
  { id: "checklist", label: "App Checklist", icon: "✅", shortLabel: "Checklist" },
];

interface ResultsViewProps {
  sections: AllSections;
  activeSection: Section;
  onSectionSelect: (section: Section) => void;
  onReset: () => void;
  jobDescription: string;
}

export default function ResultsView({
  sections,
  activeSection,
  onSectionSelect,
  onReset,
  jobDescription,
}: ResultsViewProps) {
  const activeData = sections[activeSection];

  const getStatusIndicator = (section: Section) => {
    const data = sections[section];
    if (data.status === "loading") return "animate-pulse bg-indigo-400";
    if (data.status === "done") return "bg-emerald-400";
    if (data.status === "error") return "bg-red-400";
    return "bg-slate-600";
  };

  // Count completed sections
  const doneCount = Object.values(sections).filter(
    (s) => s.status === "done"
  ).length;
  const totalCount = Object.keys(sections).length;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Top bar */}
      <header className="border-b border-slate-200 bg-white px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={onReset}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm transition-colors"
          >
            <span>←</span>
            <span className="hidden sm:inline">New Analysis</span>
          </button>
          <div className="w-px h-4 bg-slate-200" />
          <div className="flex items-center gap-2">
            <span className="text-slate-900 font-semibold text-sm">
              Job Application Copilot
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs text-slate-400">
            {doneCount}/{totalCount} sections ready
          </div>
          {doneCount > 0 && (
            <div className="h-1.5 w-20 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${(doneCount / totalCount) * 100}%` }}
              />
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-56 lg:w-64 bg-slate-950 flex-shrink-0 flex flex-col border-r border-slate-800">
          <div className="p-4 border-b border-slate-800">
            <div className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">
              Application Sections
            </div>
            <div className="text-slate-600 text-xs">
              Click to generate each section
            </div>
          </div>

          <nav className="flex-1 p-2 overflow-y-auto">
            {TABS.map((tab) => {
              const isActive = activeSection === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => onSectionSelect(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all mb-1 text-left ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  <span className="text-base flex-shrink-0">{tab.icon}</span>
                  <span className="flex-1 font-medium truncate">
                    {tab.shortLabel}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${getStatusIndicator(tab.id)}`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Sidebar footer */}
          <div className="p-4 border-t border-slate-800">
            <div className="text-slate-600 text-xs leading-relaxed">
              Sections load on demand. Click any tab to generate that section.
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-white">
          <ContentPanel
            section={activeSection}
            data={activeData}
            tab={TABS.find((t) => t.id === activeSection)!}
            onRetry={() => onSectionSelect(activeSection)}
            jobDescription={jobDescription}
          />
        </main>
      </div>
    </div>
  );
}
