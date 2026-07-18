import OpenAI, { APIError } from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { createMockOrganizedThought } from "@/lib/mock-organizer";
import { ORGANIZER_SYSTEM_PROMPT } from "@/lib/organizer-prompt";
import {
  organizedThoughtSchema,
  organizeThoughtRequestSchema,
} from "@/lib/schemas";

export const runtime = "nodejs";

function errorResponse(status: number, code: string, message: string) {
  return Response.json({ error: { code, message } }, { status });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "INVALID_JSON", "The request body must be valid JSON.");
  }

  const parsedRequest = organizeThoughtRequestSchema.safeParse(body);
  if (!parsedRequest.success) {
    return Response.json(
      {
        error: {
          code: "INVALID_REQUEST",
          message: parsedRequest.error.issues[0]?.message ?? "The thought is invalid.",
        },
      },
      { status: 400 },
    );
  }

  const { originalThought } = parsedRequest.data;
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  if (!apiKey) {
    if (process.env.NODE_ENV === "development") {
      return Response.json({
        result: createMockOrganizedThought(originalThought),
        source: "mock",
      });
    }

    return errorResponse(503, "NOT_CONFIGURED", "The organizer is not configured yet.");
  }

  try {
    const client = new OpenAI({ apiKey });
    const response = await client.responses.parse({
      model: process.env.OPENAI_MODEL?.trim() || "gpt-5.6-luna",
      input: [
        { role: "system", content: ORGANIZER_SYSTEM_PROMPT },
        { role: "user", content: originalThought },
      ],
      text: {
        format: zodTextFormat(organizedThoughtSchema, "organized_thought"),
      },
    });

    if (!response.output_parsed) {
      return errorResponse(502, "EMPTY_RESPONSE", "The organizer could not produce a result. Please try again.");
    }

    return Response.json({ result: response.output_parsed, source: "openai" });
  } catch (error) {
    console.error("OpenAI organization request failed", error);

    if (error instanceof APIError && error.status === 429) {
      return errorResponse(503, "RATE_LIMITED", "The organizer is busy. Please try again shortly.");
    }

    if (error instanceof APIError && (error.status === 401 || error.status === 403)) {
      return errorResponse(503, "OPENAI_AUTH_ERROR", "The organizer is temporarily unavailable.");
    }

    return errorResponse(502, "OPENAI_ERROR", "We couldn’t organize this thought. Please try again.");
  }
}
