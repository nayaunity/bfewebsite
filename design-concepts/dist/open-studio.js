function desktopBar(label, detail = '') {
  return `<div class="desktop-window-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${label}</span><span class="desktop-window-detail">${detail}</span></div>`;
}

function coachingDesktop() {
  const wave = [10,18,29,15,36,50,31,20,44,64,47,28,14,30,52,66,39,23,47,58,34,17,27,43,30,12];
  return `<aside class="coaching-desktop" aria-labelledby="coaching-title">
    <p class="coaching-label">EXECUTIVE CONTENT ADVISORY <span>3 MONTHS</span></p>
    <h3 id="coaching-title">Your expertise.<br><em>Market influence.</em></h3>
    <div class="coaching-canvas" role="img" aria-label="Your ideas become a voice guide and an AI-assisted content draft, built together with Naya.">
      <div class="coaching-voice" aria-hidden="true">${desktopBar('your-ideas.m4a', '01')}
        <div class="voice-wave">${wave.map(height=>`<i style="height:${height}%"></i>`).join('')}</div>
        <p>The way <em>you</em> see it.</p>
      </div>
      <div class="coaching-guide" aria-hidden="true"><div class="guide-file"><span>voice-guide.txt</span><span>↗</span></div><strong>Your words.<br>Your rhythm.<br><em>Your point of view.</em></strong><span class="guide-underline"></span></div>
      <div class="coaching-draft" aria-hidden="true">${desktopBar('a-draft-that-sounds-like-you.doc', '03')}
        <div class="draft-copy"><span>YOUR IDEAS, TAKING SHAPE</span><strong>Sounds like <em>you.<i></i><i></i><i></i><i></i></em></strong><div class="draft-lines"><i></i><i></i></div></div>
        <span class="draft-cursor"><svg viewBox="0 0 34 40" width="25" height="29"><path d="M3 2 29 24 17 26 11 37Z" fill="currentColor" stroke="var(--studio-paper)" stroke-width="2.5"/></svg><span>Your AI team</span></span>
      </div>
      <div class="coaching-presence" aria-hidden="true">${headshot('',true)}<span>Built<br><em>together.</em></span></div>
    </div>
    <div class="coaching-footer"><p>For founders & executives.<br>A public voice that builds trust. An AI team to sustain it.</p><a class="text-link" href="${live}/executive-advisory">Explore the 1:1 engagement <span aria-hidden="true">↗</span></a></div>
  </aside>`;
}

function openStudioPage() {
  return `${experienceNav()}<main class="open-studio" id="main">
    <section class="collage-hero" aria-labelledby="hero-title">
      <div class="collage-scene"><picture class="collage-photo-sources"><img class="collage-photo" src="assets/naya-hero-photo.jpg" alt="Naya seated on wooden steps, looking up and holding her braids" width="4284" height="5712" fetchpriority="high"></picture><img class="collage-photo collage-outfit-detail" src="assets/naya-hero-updated.jpg" alt="" aria-hidden="true" width="1752" height="2336" fetchpriority="high"><img class="collage-photo collage-background-cleanup" src="assets/naya-hero-updated-clean.png" alt="" aria-hidden="true" width="1086" height="1448" fetchpriority="high">
      <aside class="collage-notification" aria-label="A new possibility"><p><span class="notification-icon" aria-hidden="true">↗</span> A new possibility</p><h2>Become known for what you know.</h2><p>I build AI content teams for founders and executives and create campaigns for the world's leading technology brands.</p><a href="${live}/work-with-naya">Explore working together <span aria-hidden="true">↗</span></a></aside>
      <a class="collage-folder" href="${live}/brand-partnerships" aria-label="Explore brand partnerships"><span class="folder-graphic" aria-hidden="true"><i></i></span><span>brand partnerships</span></a>
      <a class="collage-window collage-content-window" href="${live}/brand-partnerships" aria-label="Explore brand partnerships"><span class="collage-window-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>Behind the scenes</span><span aria-hidden="true">↗</span></span><img src="assets/naya-on-set.jpg" alt="Naya on set behind a camera" width="1179" height="960"><span class="collage-window-caption">The story is the work.</span></a>
      <button class="collage-window collage-ai-window" data-project="editor" aria-label="Watch the AI editing team demo"><span class="collage-window-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>AI editing team</span><span aria-hidden="true">↗</span></span><img src="assets/editor-poster.jpg" alt="Preview of Naya’s AI editing workflow"><span class="collage-play"><span aria-hidden="true">▶</span> Watch the build</span></button>
      <div class="collage-caption"><span>Brand partnerships.<br> Executive Content Advisory.</span></div>
      <div class="collage-dock" role="group" aria-label="Explore ways to work together"><a class="collage-dock-service" href="${live}/brand-partnerships">Brands</a><a class="collage-dock-service" href="${live}/executive-advisory">Advisory</a><a class="collage-dock-service" href="${live}/workshops">Workshops</a><button class="collage-motion-toggle" type="button" aria-label="Pause floating animation" aria-pressed="false" title="Pause motion"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path class="collage-motion-pause" d="M4 3h3v10H4zm5 0h3v10H9z"/><path class="collage-motion-play" d="M4 2.5 13 8l-9 5.5z"/></svg></button><a href="#studio-intro" aria-label="Explore the rest of the studio"><span aria-hidden="true">↘</span></a></div>
      <span class="collage-selected-note" aria-hidden="true">your expertise. out in the world.</span>
      </div>
      <div class="collage-heading">
        <p class="collage-eyebrow">NAYA BERE / ENGINEER. CREATOR. FOUNDER.</p>
        <h1 id="hero-title"><span class="collage-greeting">INVISIBLE<br>EXPERTISE?</span><span class="collage-selection"><em>Make it<br> visible.</em><i class="select-handle select-tl" aria-hidden="true"></i><i class="select-handle select-tr" aria-hidden="true"></i><i class="select-handle select-bl" aria-hidden="true"></i><i class="select-handle select-br" aria-hidden="true"></i></span></h1>
        <span class="collage-cursor" aria-hidden="true"><svg viewBox="0 0 34 40" width="34" height="40"><path d="M3 2 29 24 17 26 11 37Z" fill="currentColor" stroke="#fffef5" stroke-width="2.5"/></svg><span>Naya</span></span>
      </div>

    </section>

    <section class="os-intro desktop-window" id="studio-intro" aria-labelledby="intro-title">${desktopBar('The business case', 'Evidence, then execution')}
      <p class="os-index"><span>01 / Why this work matters</span><span>Be part of the decision.</span></p>
      <h2 id="intro-title">Good content<br><em>earns consideration.</em></h2>
      <p class="os-intro-description">Your next customer is deciding whose thinking to trust and which products belong in their world. Give them something worth paying attention to, remembering, and sharing.</p>
      <div class="os-evidence-grid">
        <article class="os-evidence-card"><p class="os-evidence-label">FOR FOUNDERS & EXECUTIVES</p><strong class="os-evidence-number">52<span>%</span></strong><h3>Your perspective can influence the choice.</h3><p>Of B2B decision-makers said thought leadership helped their buying group decide which vendor to choose.</p><a class="os-research-source" href="https://www.edelman.com/insights/thought-leadership-isnt-just-what-you-say-its-what-people-do-it" target="_blank" rel="noopener noreferrer">Edelman–LinkedIn, 2026 · 1,100+ executives ↗</a></article>
        <article class="os-evidence-card"><p class="os-evidence-label">FOR BRANDS & THEIR AGENCIES</p><strong class="os-evidence-number">48<span>%</span></strong><h3>Creators have a place in the media plan.</h3><p>Of U.S. creator ad buyers surveyed rated creators a “must buy.” Choosing the right voice for your brand matters.</p><a class="os-research-source" href="https://www.iab.com/insights/2025-creator-economy-ad-spend-strategy-report/" target="_blank" rel="noopener noreferrer">IAB + Advertiser Perceptions, 2025 ↗</a></article>
      </div>
      <p class="os-evidence-bridge">Invisible expertise is a missed opportunity: the people choosing their next partner never get to see how you think. I help leaders make that thinking visible, and brands turn technology into stories people can understand and use. AI and engineering give that work a system that can scale.</p>
      <div class="os-proof-signature"><img src="assets/naya-on-set.jpg" alt="Naya behind the scenes on a shoot" width="1179" height="960" loading="lazy"><p>An engineer’s brain. A creator’s eye.<br><em>A founder’s ambition.</em></p></div>
      <div class="os-company"><div class="os-community"><strong>350K+</strong><span>people in the community<br> behind The Black Female Engineer</span></div><div class="os-brands"><p>A few brands I’ve partnered with</p><div class="partner-names"><span class="microsoft">Microsoft</span><span class="amazon">amazon</span><span class="openai">OpenAI</span><span class="linkedin">LinkedIn</span><span class="anthropic">ANTHROPIC</span></div></div></div>
    </section>

    ${invitationSection(true)}

    <section class="os-work desktop-window" id="work" aria-labelledby="work-title">${desktopBar('My work', '3 collections')}
      <div class="os-work-top"><p class="os-index">02 / Inside the work</p><span>Open a project. Follow the idea.</span></div>
      <div class="os-work-layout">
        <div class="os-work-copy"><h2 id="work-title">Give people<br> a reason<br> <em>to choose.</em></h2><p>A product people understand. A point of view worth sharing. A production system that keeps your standards intact. Here’s how I connect the creative work to the business behind it.</p><aside class="os-private-sharing"><strong>89%</strong><p>of B2B decision-makers who shared thought leadership used private channels. Useful ideas travel through emails, DMs, work chats, and meetings.</p><a class="os-research-source" href="https://www.edelman.com/insights/thought-leadership-isnt-just-what-you-say-its-what-people-do-it" target="_blank" rel="noopener noreferrer">Edelman–LinkedIn, 2026 ↗</a></aside><div class="os-work-controls" role="group" aria-label="Explore a type of work"><button type="button" data-exhibit="content" aria-pressed="true" aria-controls="exhibit-content"><span>01</span> The content <b aria-hidden="true">↗</b></button><button type="button" data-exhibit="systems" aria-pressed="false" aria-controls="exhibit-systems"><span>02</span> The systems <b aria-hidden="true">↗</b></button><button type="button" data-exhibit="thinking" aria-pressed="false" aria-controls="exhibit-thinking"><span>03</span> The thinking <b aria-hidden="true">↗</b></button></div></div>
        <div class="os-exhibits">
          <article class="os-exhibit" id="exhibit-content"><a class="os-content-frame" href="${live}/brand-partnerships" aria-label="Explore Naya’s content and brand partnerships"><img src="assets/naya-on-set.jpg" alt="Naya in front of the camera on a creator shoot" width="1179" height="960" loading="lazy"><span class="os-frame-label"><i aria-hidden="true"></i> ON BOTH SIDES OF THE LENS</span><span class="os-round-link" aria-hidden="true">↗</span></a><div class="os-exhibit-caption"><h3>A good story makes<br> <em>the technology matter.</em></h3><span>CONTENT & BRAND PARTNERSHIPS</span></div></article>
          <article class="os-exhibit" id="exhibit-systems" hidden><button class="os-system-frame" data-project="editor" aria-label="Watch Naya’s AI editing workflow"><span class="os-browser-bar"><i aria-hidden="true">● ● ●</i> FROM FOOTAGE TO FIRST CUT</span><img src="assets/editor-poster.jpg" alt="Naya’s working AI video editing system" loading="lazy"><span class="os-demo-button"><span aria-hidden="true">▶</span> Watch the walkthrough</span></button><div class="os-exhibit-caption"><h3>Built for the way<br> <em>I actually work.</em></h3><span>AI VIDEO EDITING TEAM</span></div></article>
          <article class="os-exhibit" id="exhibit-thinking" hidden><a class="os-thinking-frame" href="${live}/resources/content-engineering-blueprint" aria-label="Explore the Content Engineering Blueprint"><span class="os-thinking-note">The thinking<br> behind the output.</span>${projectBook()}<span class="os-round-link" aria-hidden="true">↗</span></a><div class="os-exhibit-caption"><h3>Creative instincts.<br> <em>Repeatable systems.</em></h3><span>THE CONTENT ENGINEERING BLUEPRINT</span></div></article>
        </div>
      </div>
    </section>

    <section class="os-speaking" aria-labelledby="speaking-title">
      <div class="os-speaking-heading"><p class="os-index">03 / In the room</p><h2 id="speaking-title">Build buyer confidence.<br> <em>Across your leadership team.</em></h2></div>
      <div class="os-stage"><div class="os-stage-copy"><p>FOR AGENCIES & VC TEAMS</p><h3>Your leaders.<br> Their <em>voices.</em></h3><p>When buyers evaluate a company, its leaders’ thinking can become part of the evidence. Our half-day workshop helps your clients and portfolio founders articulate that thinking, with individual social audits and AI workflows to sustain it.</p><a class="button" href="#brief-form" data-inquiry="agency">Plan a workshop <span aria-hidden="true">↗</span></a></div>${coachingDesktop()}</div>
    </section>

    <div data-community-stories></div>
    <section class="os-founder" id="about" aria-labelledby="founder-title">
      <div class="os-founder-heading"><p class="os-index">04 / The person behind it</p><span>Software engineer. Creator. Business owner.</span></div>
      <div class="os-founder-layout">${toolPortrait()}<div class="os-founder-copy">${desktopBar('A little about me', 'Read me')}<h2 id="founder-title">I do this<br> in my own<br> <em>business.</em></h2><p>I started The Black Female Engineer to bring more people into the conversation around technology. It’s grown into a community of 350K+ and a business I’m building every day.</p><p>That audience is the result of making technical ideas clear, useful, and worth returning to. I bring the same creative judgment and engineering discipline to your brand or leadership team: a distinct perspective, backed by a system that protects it.</p><a class="text-link" href="${live}/about">A little more about me <span aria-hidden="true">↗</span></a><div class="os-founder-note"><span class="small-folder" aria-hidden="true"></span><span>After the three months</span><h3>A system you<br> <em>keep using.</em></h3><p>Continue with monthly review and tuning, or use your trained AI system independently.</p><a class="text-link" href="${live}/executive-advisory#ownership-title">See what you take with you <span aria-hidden="true">↗</span></a></div></div></div>
      <div class="os-founder-signature" aria-hidden="true">Naya.</div>
    </section>

    <section class="os-notes" aria-labelledby="resources-title"><div class="os-notes-heading"><p class="os-index">05 / Take an idea with you</p><h2 id="resources-title">A few things<br> <em>worth opening.</em></h2><a class="text-link" href="${live}/resources">See how I think <span aria-hidden="true">↗</span></a></div><a class="os-note-book" href="${live}/resources/content-engineering-blueprint"><div class="resource-folder"><div class="folder-graphic"><div class="resource-document">${projectBook()}</div></div></div><span>The systems behind the content <b aria-hidden="true">↗</b></span></a><a class="os-note-image" href="${live}/blog/create-a-gpt-of-your-future-self"><div class="resource-folder"><div class="folder-graphic"><div class="resource-image-print"><img src="assets/future-self.png" alt="Future GPT guide with blue sunglasses" width="1280" height="720" loading="lazy"></div></div></div><span>A GPT of your future self <b aria-hidden="true">↗</b></span></a></section>

    ${invitationBrief(true)}
    <div class="os-farewell"><p>You have something to say.<br> <em>Let’s make room for it.</em></p><a href="mailto:naya@bfepartnerships.com">naya@bfepartnerships.com <span aria-hidden="true">↗</span></a></div>
  </main>${footer()}${experienceDialogs()}`;
}

function initOpenStudio() {
  if (concept !== 'world') return;
  const hero = document.querySelector('.collage-hero');
  const motionToggle = document.querySelector('.collage-motion-toggle');
  motionToggle?.addEventListener('click', () => {
    const paused = hero.dataset.motion !== 'paused';
    hero.dataset.motion = paused ? 'paused' : 'running';
    motionToggle.setAttribute('aria-pressed', String(paused));
    motionToggle.setAttribute('aria-label', paused ? 'Resume floating animation' : 'Pause floating animation');
    motionToggle.title = paused ? 'Resume motion' : 'Pause motion';
  });
  document.querySelectorAll('[data-exhibit]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-exhibit]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelectorAll('.os-exhibit').forEach(panel => { panel.hidden = panel.id !== `exhibit-${button.dataset.exhibit}`; });
    });
  });
}
