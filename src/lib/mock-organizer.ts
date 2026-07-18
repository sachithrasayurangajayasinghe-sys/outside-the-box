import type { OrganizedThought, ThoughtOrganizer } from "@/lib/thought";

const TITLE_FILLER = new Set([
  "a", "about", "and", "at", "but", "for", "i", "in", "is", "it", "my",
  "of", "on", "really", "that", "the", "this", "to", "with",
]);

function normalize(input: string): string {
  return input.trim().replace(/\s+/g, " ");
}

function completeThought(input: string): string {
  let thought = normalize(input)
    .replace(/\bi\b/g, "I")
    .replace(/\s+but\s+/gi, ", but ")
    .replace(/\s+because\s+/gi, " because ");

  if (/^(need|have|want|plan|should|must|forgot|remember) to\b/i.test(thought)) {
    thought = `I ${thought.charAt(0).toLowerCase()}${thought.slice(1)}`;
  } else if (/^worried about\b/i.test(thought)) {
    thought = `I’m ${thought.charAt(0).toLowerCase()}${thought.slice(1)}`;
  } else if (/^(thinking|wondering) (about|whether)\b/i.test(thought)) {
    thought = `I’m ${thought.charAt(0).toLowerCase()}${thought.slice(1)}`;
  }

  thought = thought
    .replace(/(^|[.!?]\s+)([a-z])/g, (_, boundary: string, letter: string) => `${boundary}${letter.toUpperCase()}`)
    .replace(/\s+([,.!?])/g, "$1");

  return /[.!?]$/.test(thought) ? thought : `${thought}.`;
}

function trimPhrase(phrase: string, maximumWords = 7): string {
  return phrase
    .replace(/^(that|about|the idea (?:that|to|for))\s+/i, "")
    .replace(/\s+(because|but|and)\s+.*$/i, "")
    .replace(/[.!?]+$/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, maximumWords)
    .join(" ");
}

function sentenceCase(phrase: string): string {
  if (!phrase) return "A thought for tomorrow";
  return phrase.charAt(0).toUpperCase() + phrase.slice(1);
}

function extractAction(thought: string): string | undefined {
  return thought.match(/\b(?:need|have|want|plan|remember|forgot) to\s+([^,.!?]+)/i)?.[1]
    ?? thought.match(/\b(?:should|must)\s+([^,.!?]+)/i)?.[1];
}

function makeTitle(input: string): string {
  const thought = normalize(input);

  const action = extractAction(thought);
  if (action) return sentenceCase(trimPhrase(action, 6));

  const decision = thought.match(/\b(?:decid(?:e|ing)|choose|wonder(?:ing)?)\s+(?:whether|between|if)?\s*([^,.!?]+)/i)?.[1];
  if (decision) return sentenceCase(trimPhrase(decision.replace(/^to\s+/i, ""), 7));

  const concern = thought.match(/\b(?:worried|anxious|concerned|thinking)\s+(?:that|about)\s+([^,.!?]+)/i)?.[1];
  if (concern) return sentenceCase(trimPhrase(concern, 6));

  const idea = thought.match(/\bidea\s+(?:that|to|for|about)\s+([^,.!?]+)/i)?.[1];
  if (idea) return sentenceCase(trimPhrase(idea, 6));

  const usefulWords = thought
    .replace(/[^\p{L}\p{N}'’\s-]/gu, " ")
    .split(/\s+/)
    .filter((word) => word && !TITLE_FILLER.has(word.toLowerCase()))
    .slice(0, 6)
    .join(" ");

  return sentenceCase(usefulWords || trimPhrase(thought, 6));
}

function makeNextStep(input: string): string {
  const thought = normalize(input);
  const lower = thought.toLowerCase();

  if (/\b(whether|decide|deciding|choose|choice|option)\b/.test(lower)) {
    return "List the two options and one tradeoff for each.";
  }

  if (/\b(call|email|message|text|talk|speak|conversation)\b/.test(lower)) {
    return "Draft the first sentence you want to say.";
  }

  if (/\b(idea|build|create|make|write|design)\b/.test(lower)) {
    return "Capture the idea as a three-point outline.";
  }

  const action = extractAction(thought);
  if (action) {
    const task = trimPhrase(action, 8);
    return `Put “${task}” at the top of tomorrow’s task list.`;
  }

  if (/\b(worried|anxious|afraid|concerned|stress|stressed)\b/.test(lower)) {
    return "Write down one part of this you can influence tomorrow.";
  }

  return "Write one sentence naming what needs your attention first.";
}

export function createMockOrganizedThought(originalThought: string): OrganizedThought {
  return {
    title: makeTitle(originalThought),
    cleanedUpThought: completeThought(originalThought),
    oneNextStep: makeNextStep(originalThought),
  };
}

// Replace this implementation with an API-backed organizer later. The UI only
// depends on the ThoughtOrganizer contract and does not know how results are made.
export const organizeThought: ThoughtOrganizer = async (originalThought) => {
  await new Promise((resolve) => window.setTimeout(resolve, 650));
  return createMockOrganizedThought(originalThought);
};
