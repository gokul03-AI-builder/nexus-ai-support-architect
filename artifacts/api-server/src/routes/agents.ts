import { Router, type IRouter } from "express";
import { db, agentsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateAgentBody,
  UpdateAgentBody,
  GetAgentParams,
  UpdateAgentParams,
  DeleteAgentParams,
  SimulateConversationBody,
  SimulateConversationParams,
} from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";

const router: IRouter = Router();

function formatAgent(agent: typeof agentsTable.$inferSelect) {
  return {
    id: String(agent.id),
    name: agent.name,
    websiteUrl: agent.websiteUrl,
    companyName: agent.companyName,
    industry: agent.industry,
    status: agent.status as "draft" | "active" | "paused",
    tone: agent.tone as "friendly" | "professional" | "technical",
    responseLength: agent.responseLength as "short" | "balanced" | "detailed",
    escalationThreshold: agent.escalationThreshold as "low" | "medium" | "high",
    capabilities: agent.capabilities ?? [],
    escalationRules: agent.escalationRules ?? [],
    supportTopics: agent.supportTopics ?? [],
    conversationsCount: agent.conversationsCount ?? 0,
    createdAt: agent.createdAt.toISOString(),
    updatedAt: agent.updatedAt.toISOString(),
  };
}

router.get("/agents", async (_req, res) => {
  try {
    const agents = await db.select().from(agentsTable).orderBy(agentsTable.createdAt);
    res.json(agents.map(formatAgent));
  } catch (error) {
    console.error("List agents error:", error);
    res.status(500).json({ error: "server_error", message: "Failed to list agents" });
  }
});

router.post("/agents", async (req, res) => {
  try {
    const data = CreateAgentBody.parse(req.body);
    const [agent] = await db
      .insert(agentsTable)
      .values({
        name: data.name,
        websiteUrl: data.websiteUrl,
        companyName: data.companyName,
        industry: data.industry,
        tone: data.tone,
        responseLength: data.responseLength,
        escalationThreshold: data.escalationThreshold,
        capabilities: data.capabilities,
        escalationRules: data.escalationRules,
        supportTopics: data.supportTopics,
      })
      .returning();

    res.status(201).json(formatAgent(agent));
  } catch (error) {
    console.error("Create agent error:", error);
    res.status(400).json({ error: "create_failed", message: "Failed to create agent" });
  }
});

router.get("/agents/:id", async (req, res) => {
  try {
    const { id } = GetAgentParams.parse(req.params);
    const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, parseInt(id)));

    if (!agent) {
      res.status(404).json({ error: "not_found", message: "Agent not found" });
      return;
    }

    res.json(formatAgent(agent));
  } catch (error) {
    console.error("Get agent error:", error);
    res.status(500).json({ error: "server_error", message: "Failed to get agent" });
  }
});

router.put("/agents/:id", async (req, res) => {
  try {
    const { id } = UpdateAgentParams.parse(req.params);
    const data = UpdateAgentBody.parse(req.body);

    const updateData: Partial<typeof agentsTable.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (data.name !== undefined) updateData.name = data.name;
    if (data.tone !== undefined) updateData.tone = data.tone;
    if (data.responseLength !== undefined) updateData.responseLength = data.responseLength;
    if (data.escalationThreshold !== undefined) updateData.escalationThreshold = data.escalationThreshold;
    if (data.capabilities !== undefined) updateData.capabilities = data.capabilities;
    if (data.escalationRules !== undefined) updateData.escalationRules = data.escalationRules;
    if (data.supportTopics !== undefined) updateData.supportTopics = data.supportTopics;
    if (data.status !== undefined) updateData.status = data.status;

    const [agent] = await db
      .update(agentsTable)
      .set(updateData)
      .where(eq(agentsTable.id, parseInt(id)))
      .returning();

    if (!agent) {
      res.status(404).json({ error: "not_found", message: "Agent not found" });
      return;
    }

    res.json(formatAgent(agent));
  } catch (error) {
    console.error("Update agent error:", error);
    res.status(500).json({ error: "server_error", message: "Failed to update agent" });
  }
});

router.delete("/agents/:id", async (req, res) => {
  try {
    const { id } = DeleteAgentParams.parse(req.params);
    await db.delete(agentsTable).where(eq(agentsTable.id, parseInt(id)));
    res.status(204).send();
  } catch (error) {
    console.error("Delete agent error:", error);
    res.status(500).json({ error: "server_error", message: "Failed to delete agent" });
  }
});

router.post("/agents/:id/simulate", async (req, res) => {
  try {
    const { id } = SimulateConversationParams.parse(req.params);
    const { persona, message } = SimulateConversationBody.parse(req.body);

    const [agent] = await db.select().from(agentsTable).where(eq(agentsTable.id, parseInt(id)));

    if (!agent) {
      res.status(404).json({ error: "not_found", message: "Agent not found" });
      return;
    }

    const toneInstructions = {
      friendly: "Be warm, empathetic, and conversational. Use a friendly and approachable tone.",
      professional: "Be clear, professional, and efficient. Use formal but accessible language.",
      technical: "Be precise and detailed. Use technical terminology appropriate for developers.",
    }[agent.tone] ?? "Be helpful and professional.";

    const lengthInstructions = {
      short: "Keep responses concise and to the point, 1-3 sentences.",
      balanced: "Provide moderate detail, 2-4 sentences.",
      detailed: "Give thorough, comprehensive responses with full explanations.",
    }[agent.responseLength] ?? "Provide balanced responses.";

    const thresholdInstructions = {
      low: "Escalate to human support for most complex or sensitive issues.",
      medium: "Escalate for billing disputes, security issues, or when you cannot confidently help.",
      high: "Only escalate for critical issues that are clearly beyond your capabilities.",
    }[agent.escalationThreshold] ?? "Use good judgment for escalation.";

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 1024,
      messages: [
        {
          role: "system",
          content: `You are the AI customer support agent for ${agent.companyName} (${agent.industry} company).

Your capabilities:
${agent.capabilities.map((c) => `- ${c}`).join("\n")}

Escalation rules:
${agent.escalationRules.map((r) => `- ${r}`).join("\n")}

Topics you handle:
${agent.supportTopics.map((t) => `- ${t}`).join("\n")}

Tone instructions: ${toneInstructions}
Response length: ${lengthInstructions}
Escalation threshold: ${thresholdInstructions}

After your response, on a new line, add a JSON object (do not include in the main response text):
{"shouldEscalate": true/false, "escalationReason": "reason if escalating or null", "confidence": 0.0-1.0}`,
        },
        {
          role: "user",
          content: `[Customer persona: ${persona}]\n\n${message}`,
        },
      ],
    });

    const rawContent = completion.choices[0]?.message?.content ?? "";

    const jsonMatch = rawContent.match(/\{[^}]+\}$/m);
    let metadata = { shouldEscalate: false, escalationReason: null as string | null, confidence: 0.85 };

    if (jsonMatch) {
      try {
        metadata = JSON.parse(jsonMatch[0]);
      } catch {
        // use defaults
      }
    }

    const response = rawContent.replace(/\{[^}]+\}$/m, "").trim();

    await db
      .update(agentsTable)
      .set({ conversationsCount: (agent.conversationsCount ?? 0) + 1, updatedAt: new Date() })
      .where(eq(agentsTable.id, parseInt(id)));

    res.json({
      response,
      shouldEscalate: metadata.shouldEscalate,
      escalationReason: metadata.escalationReason ?? undefined,
      confidence: metadata.confidence,
    });
  } catch (error) {
    console.error("Simulate error:", error);
    res.status(500).json({ error: "server_error", message: "Failed to simulate conversation" });
  }
});

export default router;
