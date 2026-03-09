"use client";

interface MarkdownContentProps {
  content: string;
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  const lines = content.split("\n");

  const renderLine = (line: string, index: number) => {
    // H2 heading
    if (line.startsWith("## ")) {
      return (
        <h2 key={index} className="text-lg font-bold text-slate-800 mt-6 mb-2 first:mt-0">
          {renderInline(line.slice(3))}
        </h2>
      );
    }

    // H3 heading
    if (line.startsWith("### ")) {
      return (
        <h3 key={index} className="text-base font-semibold text-slate-700 mt-4 mb-1.5">
          {renderInline(line.slice(4))}
        </h3>
      );
    }

    // H1 heading
    if (line.startsWith("# ")) {
      return (
        <h1 key={index} className="text-xl font-bold text-slate-900 mt-6 mb-3 first:mt-0">
          {renderInline(line.slice(2))}
        </h1>
      );
    }

    // Bullet points
    if (line.startsWith("- ") || line.startsWith("* ")) {
      return (
        <li key={index} className="text-slate-600 leading-relaxed mb-1 ml-4 list-disc">
          {renderInline(line.slice(2))}
        </li>
      );
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      const match = line.match(/^(\d+)\.\s(.*)$/);
      if (match) {
        return (
          <li key={index} className="text-slate-600 leading-relaxed mb-1 ml-4 list-decimal">
            {renderInline(match[2])}
          </li>
        );
      }
    }

    // Horizontal rule
    if (line === "---" || line === "***") {
      return <hr key={index} className="border-slate-200 my-4" />;
    }

    // Empty line
    if (line.trim() === "") {
      return <br key={index} />;
    }

    // Regular paragraph
    return (
      <p key={index} className="text-slate-600 leading-relaxed mb-2">
        {renderInline(line)}
      </p>
    );
  };

  const renderInline = (text: string): React.ReactNode => {
    // Handle **bold** and *italic* inline
    const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-slate-800">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return (
          <em key={i} className="italic text-slate-500">
            {part.slice(1, -1)}
          </em>
        );
      }
      return part;
    });
  };

  return <div className="space-y-0.5">{lines.map(renderLine)}</div>;
}
