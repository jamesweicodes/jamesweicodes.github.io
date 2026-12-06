import {
  contactContent,
  experienceContent,
  mediaContent,
  projectsContent,
  siteConfig,
  techStack,
} from "@/lib/site-data";

function formatBlock(title: string, body: string): string {
  return `**${title}**\n${body}`;
}

function teslaResponse(): string {
  const role = experienceContent.roles[0];
  return [
    formatBlock(
      "Role",
      `${role.title} — ${experienceContent.company}, ${experienceContent.division} (${role.period})`
    ),
    formatBlock(
      "Problem",
      "Fragmented manual coordination across accounts receivable and collections in the US, the UK, and Germany."
    ),
    formatBlock(
      "Execution",
      role.highlights.map((h) => `• ${h.lead}. ${h.detail}`).join("\n")
    ),
    formatBlock(
      "Yield / Impact",
      "A centralized work-management platform, a repeatable launch system, and predictive-model work that contributed to improved accounts-receivable outcomes."
    ),
  ].join("\n\n");
}

function projectsResponse(): string {
  const blocks = projectsContent.map((p) => {
    const status =
      p.status === "live" ? "Live demo available" : p.status === "pipeline" ? "Pipeline" : "Blueprint";
    const link = p.href ? `\nDemo: ${p.href}` : "";
    return formatBlock(
      p.title,
      `**Problem:** ${p.description.split("—")[0]?.trim() || p.description}\n**Execution:** Built with ${p.stack.join(", ")}.\n**Yield / Impact:** ${status}.${link}`
    );
  });
  return ["**Engineering & AI Portfolio**", ...blocks].join("\n\n");
}

function mediaResponse(): string {
  const ventures = mediaContent.ventures
    .map((v) => `• **${v.title}** — ${v.description} (${v.platforms.join(", ")})`)
    .join("\n");
  return [
    formatBlock("Media Operations", ventures),
    formatBlock("Gear Stack", mediaContent.gear.join(" · ")),
    formatBlock(
      "Yield / Impact",
      "Premium brand storytelling and finance-focused content optimized for YouTube, TikTok, and commercial delivery."
    ),
  ].join("\n\n");
}

function contactResponse(): string {
  return [
    formatBlock("Direct Contact", `${siteConfig.email}`),
    formatBlock(
      "Links",
      `• LinkedIn: ${siteConfig.links.linkedin}\n• GitHub: ${siteConfig.links.github}\n• YouTube: ${siteConfig.links.youtube}`
    ),
    formatBlock("Credentials", `${contactContent.education}\n${contactContent.certifications}`),
    formatBlock("Location", siteConfig.location),
  ].join("\n\n");
}

function aboutResponse(): string {
  return [
    formatBlock("Profile", `${siteConfig.name} — ${siteConfig.tagline}`),
    formatBlock("Methodology", siteConfig.theme),
    formatBlock("Core Stack", techStack.join(" · ")),
    formatBlock(
      "Yield / Impact",
      "Converts unstructured operational problems into durable, automated systems across enterprise finance, AI tooling, and media production."
    ),
  ].join("\n\n");
}

function fallbackResponse(): string {
  return [
    "**Nexus Context AI**",
    "I can provide structured briefings on:",
    "• Tesla Financial Services program delivery",
    "• AI / automation project portfolio",
    "• Videography & content operations",
    "• Contact and credentials",
    "",
    "Try: \"What does James do at Tesla?\" or \"Walk me through his AI projects\"",
    "",
    "Live demo: /lab/script-generator/",
  ].join("\n");
}

export function generateNexusResponse(query: string): string {
  const q = query.toLowerCase();

  if (/tesla|ar |accounts receivable|compliance|reporting|captive|financial services|program manager/.test(q)) {
    return teslaResponse();
  }
  if (/project|ai |automation|python|gemini|n8n|lab|script|real estate|event space|pipeline/.test(q)) {
    return projectsResponse();
  }
  if (/video|media|cinematography|wealth engine|youtube|tiktok|sony|dji|gear/.test(q)) {
    return mediaResponse();
  }
  if (/contact|email|reach|hire|linkedin|connect|recruit/.test(q)) {
    return contactResponse();
  }
  if (/who|about|james|background|summary|overview/.test(q)) {
    return aboutResponse();
  }

  return fallbackResponse();
}

export async function queryNexus(message: string): Promise<string> {
  const apiUrl = process.env.NEXT_PUBLIC_NEXUS_API_URL;

  if (apiUrl) {
    try {
      const res = await fetch(`${apiUrl.replace(/\/$/, "")}/api/nexus/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (res.ok) {
        const data = (await res.json()) as { status: string; message: string };
        return data.message;
      }
    } catch {
      /* fall through to local engine */
    }
  }

  return generateNexusResponse(message);
}
