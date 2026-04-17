import { Router, type IRouter } from "express";
import { AnalyzeWebsiteBody } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

router.post("/analyze", async (req, res) => {
  try {
    const { url } = AnalyzeWebsiteBody.parse(req.body);

    let urlToFetch = url;
    if (!urlToFetch.startsWith("http://") && !urlToFetch.startsWith("https://")) {
      urlToFetch = "https://" + urlToFetch;
    }

    let websiteContent = "";
    try {
      const response = await fetch(urlToFetch, {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; SupportAgentBot/1.0)",
        },
        signal: AbortSignal.timeout(8000),
      });
      const html = await response.text();
      websiteContent = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, "")
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 8000);
    } catch {
      websiteContent = `Website URL: ${url} (could not fetch content directly)`;
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 2048,
      messages: [
        {
          role: "system",
          content: `You are an expert at analyzing companies and designing customer support systems. 
          Analyze the provided website content and extract key information to help design an AI customer support agent.
          Always return valid JSON matching the exact schema provided.`,
        },
        {
          role: "user",
          content: `Analyze this company website and return a JSON object. URL: ${url}
          
Website content: ${websiteContent}

Return a JSON object with this exact structure:
{
  "companyName": "string (company name)",
  "companyType": "string (e.g. SaaS, E-commerce, B2B, Marketplace, etc.)",
  "industry": "string (e.g. Developer Tools, FinTech, Healthcare, etc.)",
  "keyOfferings": ["array", "of", "main", "products", "or", "services"],
  "supportChannels": ["Email", "Docs", "Chat", etc.],
  "supportTopics": ["array of 4-8 common support topics customers would ask about"],
  "summary": "2-3 sentence company description",
  "suggestedCapabilities": ["4-6 things the AI support agent should be able to do"],
  "suggestedEscalations": ["2-4 situations to escalate to human support"]
}

Be specific and realistic based on the actual website content. If you cannot determine something from the content, make an educated guess based on the URL domain name.`,
        },
      ],
    });

    const content = completion.choices[0]?.message?.content ?? "{}";

    let parsed;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      parsed = JSON.parse(jsonMatch ? jsonMatch[0] : content);
    } catch {
      parsed = {
        companyName: new URL(urlToFetch).hostname.replace("www.", ""),
        companyType: "Technology",
        industry: "Software",
        keyOfferings: ["Products and Services"],
        supportChannels: ["Email", "Website"],
        supportTopics: ["General inquiries", "Account issues", "Billing questions", "Technical support"],
        summary: `Company at ${url}. Analysis could not be fully completed.`,
        suggestedCapabilities: [
          "Answer product questions",
          "Guide onboarding",
          "Explain pricing",
          "Troubleshoot issues",
        ],
        suggestedEscalations: ["Billing disputes", "Enterprise sales inquiries"],
      };
    }

    res.json(parsed);
  } catch (error) {
    console.error("Analysis error:", error);
    res.status(400).json({
      error: "analysis_failed",
      message: error instanceof Error ? error.message : "Failed to analyze website",
    });
  }
});

export default router;
