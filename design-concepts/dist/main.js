const params = new URLSearchParams(window.location.search);
const concepts = new Set(['editorial', 'studio', 'founder', 'signal', 'cut', 'system', 'world', 'workbench', 'invitation']);
const concept = concepts.has(params.get('concept')) ? params.get('concept') : 'world';
document.body.dataset.concept = concept;
document.title = `Naya | The ${concept === 'world' ? 'Open Studio' : concept.charAt(0).toUpperCase() + concept.slice(1)} concept`;
document.querySelector(`.explorer [data-concept="${concept}"]`)?.setAttribute('aria-current', 'page');

const live = 'https://www.theblackfemaleengineer.com';
const email = (subject) => `mailto:naya@bfepartnerships.com?subject=${encodeURIComponent(subject)}`;
const star = '<svg class="star" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true"><path d="M50 0 58 33 85 15 67 42 100 50 67 58 85 85 58 67 50 100 42 67 15 85 33 58 0 50 33 42 15 15 42 33Z"/></svg>';
const headshot = (classes = '', eager = false) => `<img class="${classes}" src="assets/naya-headshot.jpg" alt="Naya smiling against a yellow background" width="1173" height="1313" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const stairs = (classes = '', eager = false) => `<img class="${classes}" src="assets/naya-stairs.jpg" alt="Naya in a red suit, seated on a sunlit staircase" width="1984" height="2976" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
const nav = (name = 'naya') => `<header class="site-header wrap">
  <a class="wordmark" href="?concept=${concept}" aria-label="Naya home">${name}<span class="wordmark-star" aria-hidden="true">✳</span></a>
  <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu <span aria-hidden="true">+</span></button>
  <nav class="site-nav" id="site-nav" aria-label="Main navigation"><a href="#work">Work with me</a><a href="#about">Meet Naya</a><a href="${live}/resources">For the community</a><a class="button nav-cta" href="#contact">Let’s talk</a></nav>
</header>`;
const partners = (label = 'A few brands I’ve partnered with') => `<section class="partners wrap" aria-label="Past brand partners"><p>${label}</p><div class="partner-names"><span class="microsoft"><i aria-hidden="true"><b></b><b></b><b></b><b></b></i>Microsoft</span><span class="amazon">amazon</span><span class="openai">OpenAI</span><span class="linkedin">LinkedIn</span><span class="anthropic">ANTHROPIC</span></div></section>`;
const footer = () => `<footer class="footer wrap"><a class="footer-name" href="?concept=${concept}">Naya Bere<span>The Black Female Engineer</span></a><div><a href="https://www.instagram.com/theblackfemaleengineer">Instagram</a><a href="https://www.linkedin.com/in/theblackfemaleengineer">LinkedIn</a><a href="${live}/resources">Resources</a></div><p>© ${new Date().getFullYear()} Nyaradzo Bere</p></footer>`;
const services = [
  {label:'For brands', title:'Brand partnerships', copy:'Make your product make sense. Thoughtful, creator-led campaigns that turn complex technology into content people want to watch, understand, and use.', detail:'Product storytelling · Educational content · Campaigns', link:'Let’s build a campaign', subject:'Brand Partnership Inquiry'},
  {label:'For teams & events', title:'Speaking & workshops', copy:'Bring a builder to the room. Keynotes and executive workshops that help your audience connect AI to the work, decisions, and opportunities in front of them.', detail:'Keynotes · Executive workshops · Conferences', link:'Bring me to your event', subject:'Speaking Inquiry'},
  {label:'For founders', title:'Private advisory', copy:'You’ve built an audience. Let’s build the business behind it. A close partnership on AI systems, product strategy, and the decisions that come with being a CEO.', detail:'Creator CEO partnerships · AI systems · Business strategy', link:'Explore a partnership', subject:'Creator CEO Partnership'}
];
const serviceRows = () => services.map(service => `<article class="service-row"><p class="eyebrow">${service.label}</p><div><h3>${service.title}</h3><p>${service.copy}</p><p class="service-detail">${service.detail}</p></div><a class="text-link" href="${email(service.subject)}">${service.link}</a></article>`).join('');
const contact = (title, desc = 'Tell me what you’re building, who you’re trying to reach, and where I can help.') => `<section class="contact-section" id="contact"><div class="wrap contact-inner"><p class="eyebrow">Good things start with a conversation</p><h2>${title}</h2><p>${desc}</p><a class="button" href="${email('Let’s work together')}">Start a conversation</a><a class="email-link" href="mailto:naya@bfepartnerships.com">naya@bfepartnerships.com</a></div></section>`;

const editorial = () => `${nav()}
<main id="main">
  <section class="editorial-hero wrap" aria-labelledby="hero-title">
    <div class="editorial-heading"><p class="eyebrow">Engineer. Creator. Your next collaborator.</p><h1 id="hero-title">BIG IDEAS.<br><span><em>Very</em> HUMAN.</span></h1></div>
    <div class="editorial-hero-bottom"><div class="hero-copy"><p>I’m Naya. I help brands, teams, and founders turn AI into something people <em>get.</em></p><a class="button" href="#work">Let’s work together</a><span class="small-note">A little curiosity. A lot of possibility.</span></div><figure class="editorial-photo">${stairs('', true)}<figcaption>Naya Bere, The Black Female Engineer</figcaption></figure><div class="hero-aside">${star}<p>Built on expertise.<br>Powered by<br><em>personality.</em></p><span class="signature">That’s my thing.</span></div></div>
  </section>
  ${partners()}
  <section class="editorial-intro wrap" id="about"><p class="eyebrow">The person behind the perspective</p><div><h2>I build things.<br>I make them <em>make sense.</em></h2><div class="intro-columns"><p>Software engineer. Educator. Founder of The Black Female Engineer. I’ve built a community of 350K+ people around making technology accessible, useful, and a little more human.</p><p>Now I bring that same mix of technical depth and storytelling to the brands and businesses shaping what comes next. From your next launch to your next big room.</p></div><a class="text-link" href="${live}/about">A little more about me</a></div></section>
  <section class="work-section wrap" id="work"><div class="section-heading"><p class="eyebrow">Let’s make something matter</p><h2>Your ambition.<br><em>My kind of work.</em></h2></div><div class="services">${serviceRows()}</div></section>
  <section class="editorial-community wrap"><div class="community-word">Still your<br><em>tech girl.</em> ${star}</div><div><p class="eyebrow">For the people who got me here</p><h2>Building your own thing?</h2><p>The resources, ideas, and community are still right here. Come learn, experiment, and build a life with more freedom.</p><a class="text-link" href="${live}/resources">Explore the free resources</a></div></section>
  ${contact('Something good<br>starts <em>here.</em>')}
</main>${footer()}`;

const studio = () => `${nav('NAYA')}
<main id="main">
  <section class="studio-hero wrap" aria-labelledby="hero-title"><div class="studio-copy"><p class="eyebrow">Tech brains. Creator energy.</p><h1 id="hero-title">Let’s make<br>AI <span class="studio-scribble">click.</span></h1><p>I’m Naya. Engineer, creator, and the person you call when your big idea needs a human connection.</p><div class="hero-buttons"><a class="button" href="#work">Create with me</a><a class="text-link" href="#about">Meet your collaborator</a></div></div><div class="studio-art"><div class="studio-photo">${headshot('', true)}</div><span class="studio-sticker sticker-top">Built by a<br><strong>real engineer.</strong></span><span class="studio-sticker sticker-bottom">Made for<br><strong>real people.</strong></span><span class="studio-flower">${star}</span><span class="studio-caption">Hello, I’m Naya!</span></div></section>
  <div class="studio-ribbon" aria-label="Storytelling, technology, and a human connection"><span>Big ideas</span><span aria-hidden="true">✳</span><span>Real expertise</span><span aria-hidden="true">✳</span><span>Human connection</span><span aria-hidden="true">✳</span></div>
  ${partners('In good company')}
  <section class="studio-work wrap" id="work"><div class="section-heading"><p class="eyebrow">A few ways to make a little noise</p><h2>Good together.</h2></div><div class="studio-cards">${services.map((s, i) => `<article class="studio-card card-${i}"><p class="eyebrow">${s.label}</p><div class="card-symbol" aria-hidden="true">${['✳', '“', '↗'][i]}</div><h3>${s.title}</h3><p>${s.copy}</p><a class="button" href="${email(s.subject)}">${s.link}</a></article>`).join('')}</div></section>
  <section class="studio-about" id="about"><div class="wrap studio-about-inner"><figure>${stairs()}<figcaption>Curiosity has always been the business plan.</figcaption></figure><div><p class="eyebrow">The Black Female Engineer</p><h2>A technical mind.<br>A people person.<br><em>Same Naya.</em></h2><p>I started creating to make tech more accessible. Today, 350K+ people are part of that story. I’m still building, still experimenting, and still finding better ways to make the complicated feel possible.</p><p>For your brand, that means a partner who understands both the technology and the people you’re trying to reach.</p><a class="text-link" href="${live}/about">Get to know me</a></div></div></section>
  <section class="studio-community wrap"><span aria-hidden="true">✳</span><div><h2>Here to learn? You’re in the right place.</h2><p>Free resources and a community of people building with AI.</p></div><a class="button" href="${live}/resources">Find your next idea</a></section>
  ${contact('Got a big idea?<br><em>I’m listening.</em>')}
</main>${footer()}`;

const founder = () => `${nav('Naya Bere')}
<main id="main">
  <section class="founder-hero wrap" aria-labelledby="hero-title"><div class="founder-copy"><p class="eyebrow">Engineer · Founder · Speaker</p><h1 id="hero-title">The next chapter<br>of your business.<br><em>Built with intention.</em></h1><p>I partner with brands, teams, and ambitious founders to turn the possibilities of AI into practical work that moves their business forward.</p><a class="button" href="#work">Explore working together</a><div class="founder-signoff"><span class="signature">Naya Bere</span><span>The Black Female Engineer</span></div></div><figure class="founder-photo">${stairs('', true)}<figcaption>A builder’s perspective. A founder’s understanding.</figcaption></figure></section>
  ${partners()}
  <section class="founder-manifesto wrap" id="about"><p class="eyebrow">A practical perspective on what’s next</p><h2>Technology is only as valuable<br>as what it helps you <em>do.</em></h2><div class="manifesto-copy"><p>My work sits at the intersection of engineering, education, and entrepreneurship. Through The Black Female Engineer, I’ve helped a community of 350K+ people explore what technology makes possible.</p><p>When we work together, you get that same practical perspective: someone who can get into the technical details, see the business opportunity, and bring people along.</p></div></section>
  <section class="founder-work" id="work"><div class="wrap"><div class="section-heading"><p class="eyebrow">Thoughtful partnerships. Meaningful work.</p><h2>A few ways<br>to <em>move forward.</em></h2></div><div class="founder-services">${[services[2], services[1], services[0]].map(s => `<article><p class="eyebrow">${s.label}</p><h3>${s.title}</h3><p>${s.copy}</p><p class="service-detail">${s.detail}</p><a class="text-link" href="${email(s.subject)}">${s.link}</a></article>`).join('')}</div></div></section>
  <section class="founder-perspective wrap"><figure>${headshot()}<figcaption>Expertise is personal.</figcaption></figure><div><p class="eyebrow">From the desk of Naya</p><h2>Building a business.<br>Sharing the <em>blueprint.</em></h2><p>I share what I learn as I build: the systems, the experiments, and the decisions behind a creator-led business. It’s where my work and my community meet.</p><a class="text-link" href="${live}/blog/60-k-business-breakdown">Read my business breakdown</a><a class="text-link secondary-resource" href="${live}/resources">Explore the resource library</a></div></section>
  ${contact('Let’s build your<br><em>next chapter.</em>', 'For brand partnerships, speaking engagements, and private advisory. Tell me a little about what you have in mind.')}
</main>${footer()}`;

document.querySelector('#site').innerHTML = ({ editorial, studio, founder, signal, cut, system, world, workbench, invitation })[concept]();
initNewDirections();
initStudioExperiences();
initOpenStudio();

const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  siteNav.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  siteNav.classList.toggle('is-open', !open);
});
siteNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

const notesDialog = document.querySelector('.design-notes');
document.querySelector('.notes-trigger').addEventListener('click', () => notesDialog.showModal());
document.querySelector('.close-notes').addEventListener('click', () => notesDialog.close());
notesDialog.addEventListener('click', event => {
  if (event.target === notesDialog) {
    const bounds = notesDialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) notesDialog.close();
  }
});
