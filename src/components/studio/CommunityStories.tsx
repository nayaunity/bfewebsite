import { communityStories, type Story } from "./community-stories";
import { StoryCard, WorkshopStories } from "./StoryCard";
import StoryReader from "./StoryReader";

export default function CommunityStories({ placement }: { placement: "workshops" | Story["id"] }) {
  if (!communityStories.length) return null;
  if (placement === "workshops") return <WorkshopStories stories={communityStories} />;

  const ordered = communityStories.toSorted((a, b) =>
    Number(b.id === placement) - Number(a.id === placement)
  );
  return <StoryReader>{ordered.map(story => <StoryCard key={story.id} story={story} />)}</StoryReader>;
}
