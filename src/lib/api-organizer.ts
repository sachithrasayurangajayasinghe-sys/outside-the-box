import { organizeThoughtResponseSchema } from "@/lib/schemas";
import type { ThoughtOrganizer } from "@/lib/thought";

type ErrorPayload = {
  error?: {
    message?: string;
  };
};

export const organizeThought: ThoughtOrganizer = async (originalThought) => {
  const response = await fetch("/api/organize", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ originalThought }),
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as ErrorPayload | null;
    throw new Error(payload?.error?.message ?? "We couldn’t organize this thought. Please try again.");
  }

  const parsed = organizeThoughtResponseSchema.safeParse(await response.json());
  if (!parsed.success) {
    throw new Error("The organizer returned an unexpected response. Please try again.");
  }

  return parsed.data.result;
};
