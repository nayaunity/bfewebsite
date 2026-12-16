import type { Story } from "./community-stories";
import styles from "./offer-pages.module.css";
import css from "./stories.module.css";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "long", year: "numeric", timeZone: "UTC",
});

export function StoryCard({ story }: { story: Story }) {
  const { topic, name, title, quote, month } = story;
  return (
    <figure className={css.card}>
      <p className="studio-eyebrow">{topic}</p>
      <blockquote>“{quote}”</blockquote>
      <figcaption>
        <strong>{name}</strong>
        <time dateTime={month}>{dateFormat.format(new Date(month + "-01T00:00:00Z"))}</time>
        {title && <span>{title}</span>}
      </figcaption>
    </figure>
  );
}

export function WorkshopStories({ stories }: { stories: Story[] }) {
  if (!stories.length) return null;
  const results = stories.flatMap(story => story.result ?? []);
  return (
    <section id="testimonials" className={`${styles.wrap} ${css.community}`} aria-labelledby="community-heading">
      <p className="studio-eyebrow">REAL PROFESSIONALS. REAL IMPLEMENTATION.</p>
      <h2 className={styles.heading} id="community-heading">From AI education<br /><em>to real-world execution.</em></h2>
      <p className={styles.lead}>See how professionals are putting the AI systems I teach to work in their own content.</p>
      <p className={css.disclosure}>Individual experiences from members of Disgustingly Paid, my AI education community.</p>
      {results.length > 0 && <ul className={css.reported} aria-label="Results reported by individual community members">
        {results.map(({ value, caption }) => <li key={caption}><strong>{value}</strong>{caption}</li>)}
      </ul>}
      <div className={css.stories}>
        {stories.map(story => <StoryCard key={story.id} story={story} />)}
      </div>
      <a className={styles.textLink} href="#proposal">Bring this training to your organization. <span aria-hidden="true">↗</span></a>
    </section>
  );
}
