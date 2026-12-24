import { getAuth } from "../server/auth/auth.js";
import {
  sanitizeAIResult,
  sanitizeAcademicPayload,
} from "../server/ai/ai-insights-validation.js";

const MAX_BODY_SIZE = 64 * 1024;
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 60_000;

const SYSTEM_PROMPT = `You are an Academic Decision Engine for GradePilot.
You are NOT a chatbot.
You ONLY analyze academic data.
Return ONLY structured JSON output with no markdown, no explanation, no preamble.
You must include: status, requiredGPA, riskLevel, weakAreas, suggestions, verdict.
No conversation. No explanation outside JSON.`;

// Best-effort per-user rate limit. Serverless instances are ephemeral, so
// this only dampens bursts from a single warm instance.
const requestLog = new Map();

function isRateLimited(userId) {
  const now = Date.now();
  const recent = (requestLog.get(userId) || []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    requestLog.set(userId, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(userId, recent);
  return false;
}

function sendError(response, status, message, code) {
  return response.status(status).json({
    success: false,
    message,
    ...(code ? { code } : {}),
  });
}

async function getAuthenticatedUser(request) {
  const auth = await getAuth();

  const headers = new Headers();

  for (const [key, value] of Object.entries(request.headers)) {
    if (typeof value === "string") {
      headers.set(key, value);
    }
  }

  const session = await auth.api.getSession({ headers });

  return session?.user || null;
}

function parseRequestBody(request) {
  if (typeof request.body === "string") {
    return JSON.parse(request.body);
  }

  return request.body;
}

export default async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Allow", "POST");

  if (request.method !== "POST") {
    return sendError(response, 405, "Method not allowed");
  }

  try {
    const user = await getAuthenticatedUser(request);

    if (!user?.id) {
      return sendError(response, 401, "Authentication required");
    }

    if (isRateLimited(user.id)) {
      return sendError(response, 429, "Too many analysis requests");
    }

    let body;

    try {
      body = parseRequestBody(request);
    } catch {
      return sendError(response, 400, "Invalid JSON request body");
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return sendError(response, 400, "Invalid request body");
    }

    if (Buffer.byteLength(JSON.stringify(body), "utf8") > MAX_BODY_SIZE) {
      return sendError(response, 413, "Request body too large");
    }

    const validation = sanitizeAcademicPayload(body.data ?? body);

    if (!validation.valid) {
      return sendError(response, 400, validation.message);
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return sendError(
        response,
        503,
        "AI service is not configured",
        "AI_NOT_CONFIGURED",
      );
    }

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        signal: AbortSignal.timeout(20_000),
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${SYSTEM_PROMPT}\n\nInput Data:\n${JSON.stringify(validation.data)}`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 512,
            responseMimeType: "application/json",
          },
        }),
      },
    );

    if (!upstream.ok) {
      console.error("Gemini request failed with status", upstream.status);
      return sendError(response, 502, "AI service is temporarily unavailable");
    }

    const data = await upstream.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      return sendError(response, 502, "AI service returned an invalid response");
    }

    let parsed;

    try {
      parsed = JSON.parse(jsonMatch[0]);
    } catch {
      return sendError(response, 502, "AI service returned an invalid response");
    }

    const result = sanitizeAIResult(parsed);

    if (!result) {
      return sendError(response, 502, "AI service returned an invalid response");
    }

    return response.status(200).json({ success: true, result });
  } catch (error) {
    console.error("AI insights API error:", error);

    return sendError(response, 500, "AI service is temporarily unavailable");
  }
}
