// Three distinct directions, following feedback on the original Studio concept.
const executiveOffers = [
  { label:'Brand partnerships', title:'Make the complex compelling.', copy:'Creator-led campaigns that connect the technology you’re building to the people you want to reach. Technical fluency, a distinct point of view, and content made to hold attention.', formats:'Product storytelling / Educational campaigns / Brand collaborations', cta:'Discuss a campaign', subject:'Brand Partnership Inquiry' },
  { label:'Speaking & executive workshops', title:'Bring a builder into the room.', copy:'Keynotes and working sessions that connect AI to the questions your audience is actually asking. Practical examples, technical perspective, and a clear connection to the business.', formats:'Keynotes / Leadership teams / Conferences', cta:'Discuss an engagement', subject:'Speaking Inquiry' },
  { label:'Private founder advisory', title:'Build the business behind the audience.', copy:'A close partnership for established creators and founders building beyond their content. We work on AI systems, products, monetization, and the decisions that come with leading a company.', formats:'Creator CEO partnerships / AI systems / Product strategy', cta:'Explore private advisory', subject:'Creator CEO Partnership' },
];

function executiveNav() {
  return `<header class="site-header wrap"><a class="executive-wordmark" href="?concept=${concept}" aria-label="Naya home">NAYA<span>BERE</span></a><button type="button" class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu <span aria-hidden="true">+</span></button><nav class="site-nav" id="site-nav" aria-label="Main navigation"><a href="#work">Partnerships</a><a href="#about">The perspective</a><a href="${live}/resources">Resources</a><a class="button nav-cta" href="#contact">Work with Naya</a></nav></header>`;
}
function executiveContact(title) {
  return `<section class="executive-contact" id="contact"><div class="wrap"><p class="eyebrow">For brands, leadership teams, and founders</p><h2>${title}</h2><div class="executive-contact-bottom"><p>Tell me what you’re building.<br>Let’s see what we can do together.</p><a class="button" href="${email('Let’s work together')}">Start a conversation</a></div><a class="contact-address" href="mailto:naya@bfepartnerships.com">naya@bfepartnerships.com</a></div></section>`;
}

function signal() {
  return `${executiveNav()}<main id="main">
    <section class="signal-hero wrap" aria-labelledby="hero-title">
      <div class="signal-kicker"><span>Content. AI. A different perspective.</span><span>Naya Bere / The Black Female Engineer</span></div>
      <h1 id="hero-title">TECHNICAL<br><span class="signal-second">DEPTH. <span class="signal-outline">CULTURAL</span></span><span class="signal-last">RELEVANCE.</span></h1>
      <div class="signal-hero-bottom"><div class="signal-intro"><p>I’m Naya. Software engineer, creator, and a partner to the brands and founders building what’s next.</p><a class="button" href="#work">Explore working together</a><p class="signal-detail">Brand partnerships / Speaking / Private advisory</p></div><figure class="signal-photo">${stairs('', true)}<figcaption><strong>THE BUILDER BEHIND THE BRAND</strong><span>Nyaradzo Bere</span></figcaption></figure><div class="signal-side-note"><span>TECHNOLOGY</span><div class="signal-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span>TRANSLATED.</span></div></div>
    </section>
    <div class="signal-proof">${partners('A few brands I’ve partnered with')}</div>
    <section class="signal-position wrap" id="about"><p class="eyebrow">The point of difference</p><h2>Understanding the technology is one thing.<br><span>Making people care is another.</span><br>I work at the intersection.</h2><div class="signal-position-bottom"><p>I’ve built a community of 350K+ people by making technology useful and understandable. I bring that experience to the teams behind the tools, the leaders navigating AI, and the founders building businesses around their expertise.</p><a class="text-link" href="${live}/about">Meet Naya</a></div></section>
    <section class="signal-work" id="work"><div class="wrap"><div class="signal-section-heading"><p class="eyebrow">Built around your next move</p><h2>THE WORK.</h2></div>${executiveOffers.map(s => `<article class="signal-offer"><h3>${s.label}</h3><div><h4>${s.title}</h4><p>${s.copy}</p><span>${s.formats}</span></div><a class="text-link" href="${email(s.subject)}">${s.cta}</a></article>`).join('')}</div></section>
    <section class="signal-dispatch wrap"><span class="dispatch-symbol" aria-hidden="true">N/B</span><div><p class="eyebrow">From the other side of the build</p><h2>The systems behind<br>the content.</h2><p>A look inside my creator business: what I build, what I automate, and what I learn along the way.</p><a class="text-link" href="${live}/blog/60-k-business-breakdown">Read the business breakdown</a></div></section>
    ${executiveContact('LET’S MAKE<br>AN IMPRESSION.')}
  </main>${footer()}`;
}

function cut() {
  return `${executiveNav()}<main id="main">
    <section class="cut-hero wrap" aria-labelledby="hero-title"><div class="cut-cover-line"><span>THE BLACK FEMALE ENGINEER</span><span>A CREATIVE MIND. A TECHNICAL FOUNDATION.</span></div><div class="cut-cover"><div class="cut-headline"><span class="cut-preface">Naya Bere</span><h1 id="hero-title">GOOD<br>TECH.<br><em>Great</em><br>STORY.</h1></div><figure class="cut-photo">${stairs('', true)}<figcaption>Engineer. Creator. Founder.</figcaption></figure><span class="cut-edge" aria-hidden="true">A DIFFERENT KIND OF PARTNER</span></div><div class="cut-hero-bottom"><p>For brands worth paying attention to.<br>And founders with something to build.</p><p>I bring technical depth and creative direction to AI, content, and the business behind both.</p><a class="button" href="#work">Let’s work together</a></div></section>
    ${partners()}
    <section class="cut-statement wrap" id="about"><div><p class="eyebrow">Substance has a point of view.</p><h2>I KNOW<br>THE CODE.<br><em>And the culture.</em></h2></div><div class="cut-statement-copy"><p>I’m a software engineer who built a creator business by making technology accessible. That means I understand the product, the audience, and what it takes to connect the two.</p><p>Through The Black Female Engineer, I’ve built a community of 350K+ people. Today, I bring that same perspective to brand campaigns, executive rooms, and private founder partnerships.</p><a class="text-link" href="${live}/about">More about Naya</a></div></section>
    <section class="cut-work" id="work"><div class="wrap"><div class="cut-work-heading"><h2>LET’S MAKE<br><em>good work.</em></h2><p>Three ways in.<br>One distinct perspective.</p></div><div class="cut-offers">${executiveOffers.map((s,i) => `<article class="cut-offer cut-offer-${i}"><p class="eyebrow">${s.label}</p><h3>${['A story<br>worth<br><em>telling.</em>','A room<br>worth<br><em>moving.</em>','A business<br>worth<br><em>building.</em>'][i]}</h3><p>${s.copy}</p><a class="text-link" href="${email(s.subject)}">${s.cta}</a></article>`).join('')}</div></div></section>
    <section class="cut-journal wrap"><div class="cut-journal-title"><p class="eyebrow">The thinking behind the work</p><h2>OPEN<br><em>notebook.</em></h2></div><div class="cut-journal-links"><a href="${live}/blog/60-k-business-breakdown"><span>Inside the business</span><h3>The systems behind my creator business</h3><p>Read the breakdown</p></a><a href="${live}/resources/content-engineering-blueprint"><span>Content & systems</span><h3>The Content Engineering Blueprint</h3><p>Explore the resource</p></a></div></section>
    ${executiveContact('YOUR NEXT<br><em>great story.</em>')}
  </main>${footer()}`;
}

function system() {
  return `${executiveNav()}<main id="main">
    <section class="system-hero wrap" aria-labelledby="hero-title"><div class="system-hero-copy"><p class="eyebrow">Naya Bere / Engineer. Creator. Founder.</p><h1 id="hero-title">CREATIVE<br>BY NATURE.<br><span>TECHNICAL<br>BY DESIGN.</span></h1><p>I connect content, AI, and business. For brands that want to be understood, and founders ready to build beyond the audience.</p><a class="button" href="#work">Find your way in</a></div><div class="system-machine"><div class="machine-label"><span>THE INTERSECTION</span><span>N/B</span></div><div class="machine-diagram" data-lens="together" aria-hidden="true"><div class="machine-ring ring-content"><span>CONTENT</span></div><div class="machine-ring ring-ai"><span>AI</span></div><span class="machine-core">NAYA</span><span class="machine-coordinate">CREATIVE THINKING × ENGINEERING</span></div><div class="lens-controls" role="group" aria-label="Explore Naya’s approach"><button type="button" data-lens="content" aria-pressed="false">Content</button><button type="button" data-lens="ai" aria-pressed="false">AI</button><button type="button" data-lens="together" aria-pressed="true">Together</button></div><div class="machine-description" aria-live="polite" aria-atomic="true"><h2 id="lens-title">The story and the system.</h2><p id="lens-copy">Creative judgment and technical depth, working on the same business problem.</p></div></div></section>
    <div class="system-proof">${partners('Experience on both sides of the partnership')}</div>
    <section class="system-work wrap" id="work"><div class="system-section-heading"><p class="eyebrow">Choose the business challenge</p><h2>WHAT ARE YOU<br><span>BUILDING?</span></h2></div><div class="system-offers">${executiveOffers.map((s,i) => `<article><span class="system-offer-tag">${['A BRAND','A TEAM','A COMPANY'][i]}</span><div><h3>${s.label}</h3><p>${s.copy}</p><span class="system-format">${s.formats}</span></div><a class="text-link" href="${email(s.subject)}">${s.cta}</a></article>`).join('')}</div></section>
    <section class="system-about" id="about"><div class="wrap"><figure>${headshot()}<figcaption>Naya Bere<br><span>The Black Female Engineer</span></figcaption></figure><div><p class="eyebrow">Built from experience</p><h2>THE PERSON<br>IN THE<br><span>SYSTEM.</span></h2><p>I’m a software engineer and founder. I build with AI, create content about it, and run the business behind it. Those perspectives inform each other.</p><p>My community of 350K+ people started with a simple idea: technology becomes valuable when people know what to do with it. That’s the principle I bring into every partnership.</p><a class="text-link" href="${live}/about">Get to know Naya</a></div></div></section>
    <section class="system-notes wrap"><div><p class="eyebrow">A view into the practice</p><h2>The work<br>behind the work.</h2></div><a href="${live}/resources/content-engineering-blueprint"><span>CONTENT SYSTEMS</span><h3>The Content<br>Engineering Blueprint</h3><p>Explore the resource</p></a><a href="${live}/blog/60-k-business-breakdown"><span>BUSINESS SYSTEMS</span><h3>Inside my<br>creator business</h3><p>Read the breakdown</p></a></section>
    ${executiveContact('BRING THE IDEA.<br><span>LET’S BUILD.</span>')}
  </main>${footer()}`;
}

function initNewDirections() {
  if (concept !== 'system') return;
  const lenses = {
    content: { title:'Make the technology make sense.', copy:'Product storytelling and educational campaigns, grounded in an engineer’s understanding of the tool.' },
    ai: { title:'Build beyond the content.', copy:'AI systems, product decisions, and practical workflows for the business behind an established creator.' },
    together: { title:'The story and the system.', copy:'Creative judgment and technical depth, working on the same business problem.' },
  };
  document.querySelectorAll('.lens-controls button').forEach(button => {
    button.addEventListener('click', () => {
      const selected = button.dataset.lens;
      document.querySelectorAll('.lens-controls button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelector('.machine-diagram').dataset.lens = selected;
      document.querySelector('#lens-title').textContent = lenses[selected].title;
      document.querySelector('#lens-copy').textContent = lenses[selected].copy;
    });
  });
}
