"use client";

import { useState, type ReactNode } from "react";
import css from "./stories.module.css";

export default function StoryReader({ children }: { children: ReactNode[] }) {
  const [index, setIndex] = useState(0);
  const count = children.length;
  const step = (by: number) => setIndex(current => (current + by + count) % count);

  return (
    <aside id="testimonials" className={css.reader} aria-label="Testimonials from the Disgustingly Paid community">
      <div className={css.intro}>
        <h3>Notes from<br /><em>my community.</em></h3>
        <p>Members of Disgustingly Paid, my AI education community, share their experiences.</p>
      </div>
      <div className={css.pages} aria-live="polite" aria-atomic="true">
        {children.map((child, i) => (
          <div key={i} aria-hidden={i !== index} className={css.page}>
            {child}
          </div>
        ))}
      </div>
      {count > 1 && <div className={css.controls}>
        <button type="button" aria-label="Previous testimonial" onClick={() => step(-1)}>←</button>
        <span>{index + 1} / {count}</span>
        <button type="button" aria-label="Next testimonial" onClick={() => step(1)}>→</button>
      </div>}
    </aside>
  );
}
