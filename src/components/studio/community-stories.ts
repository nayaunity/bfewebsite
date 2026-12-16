import "server-only";

export type Story = {
  id: "workflow" | "reel" | "footage" | "teaching";
  name: string;
  month: string; // YYYY-MM of the original post
  title?: string;
  quote: string;
  topic: string;
  result?: { value: string; caption: string };
};

// Approved display copy only. Keep original posts and review materials private.
export const communityStories: Story[] = [
  {
    id: "workflow",
    topic: "A workflow across channels",
    name: "Maddie T.",
    month: "2026-11",
    title: "Sales enablement professional",
    quote: "Set up eight Bots, started my voiceover setup (although I need to train it more), created a carousel brand guide, and started using AI to help with content analysis and production.",
    result: {
      value: "8 AI bots",
      caption: "Maddie set up a team of bots to support her content workflow."
    }
  },
  {
    id: "reel",
    topic: "Making a first Reel",
    name: "Karla R.",
    month: "2026-11",
    title: "Former corporate CPA and technology consultant",
    quote: "I am so happy with the outcome and how the bot Naya created was so strong right out of the gate!",
    result: {
      value: "1 day",
      caption: "Karla made her first AI-assisted Reel in a day with no prior editing experience."
    }
  },
  {
    id: "footage",
    topic: "Turning footage into an episode",
    name: "Kimmoy M.",
    month: "2026-10",
    title: "Consultant",
    quote: "The bots organized and indexed my clips from my Google Drive, identified how many episodes can be created based on available footage …",
    result: {
      value: "6 minutes",
      caption: "Length of the episode Kimmoy created from her travel footage."
    }
  },
  {
    id: "teaching",
    topic: "Learning the process",
    name: "Adri A.",
    month: "2026-08",
    quote: "I specifically liked how you walked through each step so it was easy to follow."
  }
];
