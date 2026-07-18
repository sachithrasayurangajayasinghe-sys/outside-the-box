export type OrganizedThought = {
  title: string;
  cleanedUpThought: string;
  oneNextStep: string;
};

export type SavedThought = {
  id: string;
  originalThought: string;
  createdAt: string;
  organized: OrganizedThought;
};

export type ThoughtOrganizer = (
  originalThought: string,
) => Promise<OrganizedThought>;
