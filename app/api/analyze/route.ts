import Anthropic from "@anthropic-ai/sdk";

export const runtime = "edge";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert career coach and talent acquisition specialist helping a software developer named Harrison apply for jobs. Harrison is a 25-year-old sports scientist turned AI-native developer. He has 50+ portfolio apps live, specializes in Next.js/TypeScript/Claude API integrations, and is based in Vancouver, Canada (open to remote). His portfolio is at dudleyrode.com. Generate the requested section concisely and practically.`;

const SECTION_PROMPTS: Record<string, string> = {
  research: `Analyze the job description and provide a Company Research Brief. Include:
## Company Overview
Brief description of what the company does, their mission, and market position.

## Culture & Values
What kind of culture do they seem to have based on the JD and any signals you can infer?

## Tech Stack
List any technologies mentioned. Infer likely stack if not explicit.

## Key Signals
2-3 important things to note about this company/role (growth stage, remote policy, team size hints, etc.)

Keep it tight — this is a pre-application brief, not a deep dive.`,

  analysis: `Analyze the job description and provide a Role Analysis. Include:
## Must-Have Requirements
Bullet list of non-negotiables from the JD.

## Nice-to-Have
Skills/experience that would help but aren't deal-breakers.

## Red Flags
Any concerning signals in the JD (vague scope, "wear many hats" overload, unrealistic expectations, etc.). Be honest but constructive.

## Match Score
Give Harrison a rough fit percentage and one sentence why.`,

  "talking-points": `Generate 5-6 Tailored Talking Points that connect Harrison's background to this specific role. Each point should:
- Be specific to THIS job description
- Reference Harrison's actual background (sports science → AI dev, 50+ portfolio apps, Next.js/TypeScript/Claude API specialist, Vancouver/remote)
- Be usable as a cover letter bullet or verbal pitch point

Format each as a bold header + 1-2 sentence explanation. Make them punchy and honest.`,

  "interview-prep": `Generate 5 likely interview questions for this role, with suggested answer angles for Harrison. Format each as:

**Q: [Question]**
*Angle:* [How Harrison should approach this — what to emphasize from his background, what story to tell, what to avoid]

Make the questions specific to the role, not generic. Include at least one behavioral, one technical, one culture-fit question.`,

  salary: `Provide Salary Intelligence for this role. Include:
## Estimated Range
Give a salary range in CAD (Harrison is in Vancouver). Note if USD conversion applies for remote US roles.

## Factors Affecting This Range
- Seniority signals from the JD
- Company size/stage hints
- Location / remote policy
- Tech stack demand

## Negotiation Note
One tactical tip for Harrison's specific situation (early-career AI dev with strong portfolio but non-traditional background).

Be direct with numbers — ranges, not vague "competitive salary" language.`,

  checklist: `Generate an Application Checklist for this specific role. Include:

## Resume Highlights to Emphasize
3-4 specific things Harrison should make prominent for THIS job.

## Cover Letter Customizations
What to include/emphasize in the cover letter for this role specifically.

## Portfolio Projects to Feature
Which types of projects from Harrison's portfolio (Next.js, AI integrations, TypeScript apps) are most relevant here.

## Application Strategy
Any tactical tips — timing, who to address, LinkedIn connection first, etc.

## Before You Submit
Quick checklist of things to verify before hitting send.`,
};

export async function POST(request: Request) {
  try {
    const { jobDescription, section } = await request.json();

    if (!jobDescription || !section) {
      return new Response(
        JSON.stringify({ error: "Missing jobDescription or section" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const sectionPrompt = SECTION_PROMPTS[section];
    if (!sectionPrompt) {
      return new Response(
        JSON.stringify({ error: `Unknown section: ${section}` }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const stream = await client.messages.stream({
      model: "claude-opus-4-5",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Here is the job description:\n\n${jobDescription}\n\n---\n\n${sectionPrompt}`,
        },
      ],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (
            chunk.type === "content_block_delta" &&
            chunk.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(chunk.delta.text));
          }
        }
        controller.close();
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Transfer-Encoding": "chunked",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
