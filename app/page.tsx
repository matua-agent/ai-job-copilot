"use client";

import { useState, useCallback } from "react";
import LandingView from "@/components/LandingView";
import ResultsView from "@/components/ResultsView";

export type Section =
  | "research"
  | "analysis"
  | "talking-points"
  | "interview-prep"
  | "salary"
  | "checklist";

export type SectionData = {
  content: string;
  status: "idle" | "loading" | "done" | "error";
};

export type AllSections = Record<Section, SectionData>;

const INITIAL_SECTIONS: AllSections = {
  research: { content: "", status: "idle" },
  analysis: { content: "", status: "idle" },
  "talking-points": { content: "", status: "idle" },
  "interview-prep": { content: "", status: "idle" },
  salary: { content: "", status: "idle" },
  checklist: { content: "", status: "idle" },
};

export default function Home() {
  const [jobDescription, setJobDescription] = useState("");
  const [sections, setSections] = useState<AllSections>(INITIAL_SECTIONS);
  const [activeSection, setActiveSection] = useState<Section>("research");
  const [view, setView] = useState<"landing" | "results">("landing");

  const fetchSection = useCallback(
    async (section: Section, jd: string) => {
      setSections((prev) => ({
        ...prev,
        [section]: { content: "", status: "loading" },
      }));

      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ jobDescription: jd, section }),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();

        if (!reader) throw new Error("No response body");

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const text = decoder.decode(value, { stream: true });
          setSections((prev) => ({
            ...prev,
            [section]: {
              content: prev[section].content + text,
              status: "loading",
            },
          }));
        }

        setSections((prev) => ({
          ...prev,
          [section]: { ...prev[section], status: "done" },
        }));
      } catch (err) {
        console.error(`Error fetching ${section}:`, err);
        setSections((prev) => ({
          ...prev,
          [section]: {
            content: "Failed to generate this section. Please try again.",
            status: "error",
          },
        }));
      }
    },
    []
  );

  const handleAnalyze = useCallback(
    async (jd: string) => {
      setJobDescription(jd);
      setSections(INITIAL_SECTIONS);
      setView("results");
      setActiveSection("research");
      // Kick off first two sections immediately
      fetchSection("research", jd);
      fetchSection("analysis", jd);
    },
    [fetchSection]
  );

  const handleSectionSelect = useCallback(
    (section: Section) => {
      setActiveSection(section);
      if (
        sections[section].status === "idle" &&
        jobDescription
      ) {
        fetchSection(section, jobDescription);
      }
    },
    [sections, jobDescription, fetchSection]
  );

  const handleReset = useCallback(() => {
    setView("landing");
    setSections(INITIAL_SECTIONS);
    setJobDescription("");
  }, []);

  if (view === "landing") {
    return <LandingView onAnalyze={handleAnalyze} />;
  }

  return (
    <ResultsView
      sections={sections}
      activeSection={activeSection}
      onSectionSelect={handleSectionSelect}
      onReset={handleReset}
      jobDescription={jobDescription}
    />
  );
}
