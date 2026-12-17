const experienceProjects = {
  shoot: { category:'Content', title:'The story is the work.', subtitle:'Behind the camera', description:'I’m a creator with an engineering background. My work connects the product, the person using it, and a story worth paying attention to.', image:'assets/naya-on-set.jpg', alt:'Naya being filmed during a creator shoot', href:'/brand-partnerships', cta:'Explore brand partnerships' },
  editor: { category:'AI systems', title:'An AI video editing team.', subtitle:'From my own workbench', description:'A working example from my business: an AI editing workflow that starts with footage and a style reference. Watch the walkthrough, then explore the full project.', image:'assets/editor-poster.jpg', alt:'Naya’s AI video editor walkthrough', video:'assets/editor-demo.mp4', href:'/ai-video-editor-workshop', cta:'Explore the AI editor' },
  blueprint: { category:'AI systems', title:'The Content Engineering Blueprint.', subtitle:'The thinking behind the output', description:'The systems, prompts, and engineering principles behind my content business. A practical look at connecting creative work to repeatable processes.', href:'/resources/content-engineering-blueprint', cta:'Explore the blueprint' },
  keynote: { category:'Speaking', title:'Content to Company.', subtitle:'A keynote by Naya Bere', description:'How AI changes the business behind a creator. A talk about building a media company, the roles AI plays, and what founders can put into practice.', href:'/talks/content-to-company', cta:'Explore the keynote' },
  future: { category:'Content', title:'A GPT of your future self.', subtitle:'An idea made useful', description:'An example of how I turn an AI capability into a concrete, personal use case people can understand and try.', image:'assets/future-self.png', alt:'Naya’s Future GPT article artwork with blue sunglasses', href:'/blog/create-a-gpt-of-your-future-self', cta:'Read the guide' },
};

function experienceNav() {
  return `<header class="site-header experience-header"><a class="experience-wordmark" href="?concept=${concept}" aria-label="Naya home">naya<span>the black female engineer</span></a><button type="button" class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu <span aria-hidden="true">+</span></button><nav class="site-nav" id="site-nav" aria-label="Main navigation"><a href="#work">Explore the work</a><a href="#about">Meet Naya</a><a href="${live}/resources">For the curious</a><a class="button" href="#contact">Let’s make something</a></nav></header>`;
}
function experienceDialogs() {
  return `<dialog class="experience-dialog" id="experience-dialog" aria-labelledby="experience-dialog-title"><button type="button" class="experience-close" aria-label="Close project">×</button><div id="experience-dialog-content"></div></dialog>`;
}
function experienceAbout() {
  return `<section class="experience-about" id="about"><div class="experience-about-image"><img src="assets/naya-on-set.jpg" alt="Naya on set, seen through a filming setup" width="1179" height="960" loading="lazy"><span>On both sides of the lens.</span></div><div class="experience-about-copy"><p class="eyebrow">Hi. I’m Naya.</p><h2>An engineer’s brain.<br>A creator’s instinct.<br><em>One very full notebook.</em></h2><p>I build things, make content, and run the business behind both. Through The Black Female Engineer, I’ve brought 350K+ people into the conversation around technology.</p><p>When we work together, all of that comes with me: technical depth, creative judgment, and the perspective of someone building her own company.</p><a class="text-link" href="${live}/about">The longer story</a></div></section>`;
}
function experienceContact() {
  return `<section class="experience-contact" id="contact"><p class="eyebrow">A good place to start</p><h2>You bring<br>the <em>ambition.</em></h2><p>Brand partnerships. Speaking. Private founder advisory.<br>Tell me what you have in mind.</p><a class="button" href="${email('Let’s make something together')}">Let’s talk about it</a><a class="contact-address" href="mailto:naya@bfepartnerships.com">naya@bfepartnerships.com</a></section>`;
}
function projectBook(type='blueprint') {
  return type==='blueprint' ? `<div class="project-book" aria-hidden="true"><span>THE BLACK FEMALE ENGINEER</span><strong>THE CONTENT<br>ENGINEERING<br><em>BLUEPRINT.</em></strong><div class="book-orbits"><i></i><i></i><i></i></div><small>Ideas. Systems. A business.</small><b>NAYA BERE</b></div>` : `<div class="project-keynote" aria-hidden="true"><span>A KEYNOTE BY NAYA BERE</span><strong>CONTENT<br><em>to</em><br>COMPANY.</strong><small>Building the business behind the audience.</small></div>`;
}

function world() { return openStudioPage(); }

function workbench() {
  return `${experienceNav()}<main id="main"><section class="workbench-hero" aria-labelledby="hero-title"><div class="workbench-intro"><p class="eyebrow">The working world of Naya Bere</p><h1 id="hero-title">A few things<br><em>I’ve put into the world.</em></h1><div><p>Content. Code. Companies.<br>Explore what I’m working on.</p><a class="text-link" href="#contact">Let’s put your idea here</a></div></div>
  <div class="bench-toolbar"><p>Open something that catches your eye.</p><div class="bench-filters" role="group" aria-label="Filter the work"><button data-filter="all" aria-pressed="true">Everything</button><button data-filter="Content" aria-pressed="false">Content</button><button data-filter="AI systems" aria-pressed="false">AI systems</button><button data-filter="Speaking" aria-pressed="false">Speaking</button></div></div>
  <div class="project-bench" id="work" data-filter="all"><span class="bench-word" aria-hidden="true">IN THE MAKING.</span>
    <button class="bench-project bench-shoot" data-project="shoot" data-category="Content"><div class="bench-film"><img src="assets/naya-on-set.jpg" alt="Naya on set behind a camera" width="1179" height="960" fetchpriority="high"><span class="film-corner top-left"></span><span class="film-corner top-right"></span><span class="film-corner bottom-left"></span><span class="film-corner bottom-right"></span><span class="film-caption">THE STORY IS THE WORK.</span></div><span class="bench-project-label"><b>Behind the camera</b><small>Content & storytelling</small></span></button>
    <button class="bench-project bench-book" data-project="blueprint" data-category="AI systems">${projectBook()}<span class="bench-project-label"><b>The Content Engineering Blueprint</b><small>From my own business</small></span></button>
    <button class="bench-project bench-video" data-project="editor" data-category="AI systems"><div class="bench-browser"><div class="bench-browser-top"><span aria-hidden="true">● ● ●</span><span>AI video editing team</span></div><img src="assets/editor-poster.jpg" alt="Preview of Naya’s AI video editing walkthrough" loading="lazy"><span class="bench-play"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m8 5 11 7-11 7Z" fill="currentColor"/></svg> Watch the build</span></div><span class="bench-project-label"><b>From footage to first cut</b><small>AI systems / Play the walkthrough</small></span></button>
    <button class="bench-project bench-talk" data-project="keynote" data-category="Speaking">${projectBook('keynote')}<span class="bench-project-label"><b>Content to Company</b><small>Speaking / Explore the keynote</small></span></button>
    <button class="bench-project bench-future" data-project="future" data-category="Content"><img src="assets/future-self.png" alt="The Future GPT guide artwork" loading="lazy"><span class="bench-project-label"><b>A GPT of your future self</b><small>Making an idea tangible</small></span></button>
  </div><p class="bench-count" aria-live="polite">Showing 5 things from my workbench.</p></section>
  <section class="bench-collaborate"><p class="eyebrow">Now, about your next thing.</p><h2>A campaign.<br>A room full of people.<br><em>A company in the making.</em></h2><div class="bench-routes">${executiveOffers.map((s,i)=>`<button data-offer="${i}"><span>${s.label}</span><strong>${s.title}</strong><span>See what we could do together <b aria-hidden="true">+</b></span></button>`).join('')}</div></section>
  ${experienceAbout()}${experienceContact()}</main>${footer()}${experienceDialogs()}`;
}

const invitationPaths = {
  brand: { subject:'Brand Partnership Inquiry', phrase:'a brand', ambition:'make our product mean something', title:'Let’s make people care.', description:'A creator-led campaign that connects what your product does to why someone would want it in their life.', category:'Brand partnerships', project:'shoot', question:'What are you launching, who is it for, and what should people understand or do?', cta:'Explore brand partnerships' },
  team: { subject:'Speaking Inquiry', phrase:'a leadership team', ambition:'bring our people into what’s next', title:'Let’s give the room a new perspective.', description:'A keynote or executive workshop that connects AI to the work, decisions, and questions in front of your people.', category:'Speaking & workshops', project:'keynote', question:'Who will be in the room, what are they navigating, and when is your event?', cta:'Explore speaking' },
  founder: { subject:'Creator CEO Partnership', phrase:'an established creator', ambition:'build the business beyond our content', title:'Let’s work on what’s behind it.', description:'A private partnership on the AI systems, products, and business decisions behind an established creator-led company.', category:'Private founder advisory', project:'blueprint', question:'What have you built so far, and what would you like the next chapter to look like?', cta:'Explore private advisory' },
};
function invitationSection(embedded = false) {
  const paths = embedded ? studioPaths : invitationPaths;
  const firstPath = paths.brand;
  return `<section class="invitation-hero${embedded ? ' os-invitation' : ''}" id="your-next" aria-labelledby="${embedded ? 'invitation-title' : 'hero-title'}"><div class="invitation-margin"><span>A NOTE TO YOUR NEXT CHAPTER</span><div class="invitation-avatar">${headshot('',true)}<span>From Naya</span></div><p>Engineer.<br>Creator.<br>Founder.<br><em>In your corner.</em></p></div><div class="invitation-paper">${embedded ? desktopBar('Your starting point', 'Made together') : ''}<div class="paper-meta"><span>Good work starts here.</span><span>Made together.</span></div><${embedded ? 'h2' : 'h1'} class="invitation-title" id="${embedded ? 'invitation-title' : 'hero-title'}">Let’s make this<br><em>about you.</em></${embedded ? 'h2' : 'h1'}><div class="invitation-sentence"><label for="visitor-type" id="visitor-pronoun">${firstPath.pronoun || 'We’re'}</label><div class="invitation-select"><select id="visitor-type">${Object.entries(paths).map(([key,path])=>`<option value="${key}">${path.phrase}</option>`).join('')}</select><span aria-hidden="true">⌄</span></div><p>ready to <span id="visitor-ambition">${firstPath.ambition}.</span></p></div><div class="invitation-response" aria-live="polite" aria-atomic="true"><span class="response-label">My first thought</span><h2 id="invitation-response-title">${firstPath.title}</h2><p id="invitation-response-copy">${firstPath.description}</p></div><div class="invitation-next"><a class="button" href="${embedded ? '#brief-form' : '#contact'}">${embedded ? 'Start the conversation' : 'Shape the brief'}</a><${embedded ? 'a' : 'button'} class="text-link invitation-work-link" ${embedded ? `href="${live}/brand-partnerships"` : 'data-project="shoot"'}>${embedded ? 'See the approach' : 'A look at my world'}</${embedded ? 'a' : 'button'}></div><span class="paper-signature">Naya</span></div><div class="invitation-peek" aria-hidden="true"><div class="peek-tab">THE POSSIBILITIES</div><span>CONTENT<br>AI<br>COMPANY.</span></div></section>`;
}
function invitationBrief(embedded = false) {
  const paths = embedded ? studioPaths : invitationPaths;
  const question = paths.brand.question;
  const topics = Object.entries(paths).filter(([,path])=>!path.briefType);
  return `<section class="brief-section" id="contact"><div class="brief-intro"><p class="eyebrow">Our starting point</p><h2>Tell me<br><em>a little more.</em></h2><p>${embedded ? 'A campaign to launch. Leaders to support. Expertise to share. Tell me what you have in mind.' : 'This becomes an email draft to me. Add what’s useful, then review it in your email app.'}</p></div><form class="brief-form${embedded ? ' desktop-compose' : ''}" id="brief-form">${embedded ? desktopBar('New message', 'Draft') + '<div class="compose-to"><span>To</span><a href="mailto:naya@bfepartnerships.com">naya@bfepartnerships.com</a></div>' : ''}<div class="brief-route"><label for="brief-type">About</label><select id="brief-type" name="enquiry">${topics.map(([key,path])=>`<option value="${key}">${path.category}</option>`).join('')}</select></div><label for="brief-company">Your company or project</label><input id="brief-company" name="company" autocomplete="organization" placeholder="The name behind the idea" maxlength="150"><label for="brief-context" id="brief-context-label">${question}</label><textarea id="brief-context" name="context" rows="4" placeholder="A few sentences is a great start." maxlength="3000" required></textarea><label for="brief-timing">Timing, if you know it</label><input id="brief-timing" name="timing" placeholder="Next quarter, a launch date, or still exploring" maxlength="200"><button class="button" type="submit">Open my email draft</button>${embedded ? '<p class="brief-email-note">Review your message in your email app before sending.</p>' : ''}<p class="brief-status" id="brief-status" role="status"></p></form></section>`;
}
function invitation() {
  return `${experienceNav()}<main id="main">${invitationSection()}
  <section class="invitation-work" id="work"><div><p class="eyebrow">A little context for the conversation</p><h2>Creative work.<br>Technical depth.<br><em>Real life experience.</em></h2></div><div class="invitation-proof"><img src="assets/naya-on-set.jpg" alt="Naya on a creator shoot" loading="lazy"><div><h3>Built on both sides.</h3><p>I know what it takes to make the content and build the systems behind it. My partnerships draw on both.</p><button class="text-link" data-project="editor">See something I’ve built</button></div></div></section>
  ${partners('A few brands I’ve partnered with')}${experienceAbout()}
  ${invitationBrief()}
  </main>${footer()}${experienceDialogs()}`;
}

function initStudioExperiences() {
  if (!['world','workbench','invitation'].includes(concept)) return;
  const dialog=document.querySelector('#experience-dialog');
  const content=document.querySelector('#experience-dialog-content');
  document.querySelectorAll('[data-offer]').forEach(button=>button.addEventListener('click',()=>{
    const offer=(concept==='world' ? studioOffers : executiveOffers)[Number(button.dataset.offer)];
    dialog.dataset.view='offer';
    content.innerHTML=`<p class="eyebrow">${offer.label}</p><h2 id="experience-dialog-title">${offer.title}</h2><p class="dialog-description">${offer.copy}</p><p class="dialog-formats">${offer.formats}</p><a class="button" ${offer.inquiry ? `href="#contact" data-inquiry="${offer.inquiry}"` : `href="${email(offer.subject)}"`}>${offer.cta}</a>`;
    dialog.showModal();
  }));
  document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
    const project=experienceProjects[button.dataset.project];
    dialog.dataset.view='project';
    const visual=project.video ? `<video class="project-dialog-video" controls playsinline preload="metadata" poster="${project.image}" aria-label="AI editing workflow walkthrough"><source src="${project.video}" type="video/mp4"></video>` : project.image ? `<img class="project-dialog-image" src="${project.image}" alt="${project.alt}">` : `<div class="project-dialog-book">${projectBook(button.dataset.project)}</div>`;
    content.innerHTML=`<p class="eyebrow">${project.subtitle}</p><h2 id="experience-dialog-title">${project.title}</h2>${visual}<p class="dialog-description">${project.description}</p><a class="button" href="${live}${project.href}">${project.cta}</a>`;
    dialog.showModal();
  }));
  const closeDialog=()=>{dialog.querySelector('video')?.pause();dialog.close();};
  dialog.querySelector('.experience-close').addEventListener('click',closeDialog);
  dialog.addEventListener('close',()=>dialog.querySelector('video')?.pause());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog();}});
  if(concept==='workbench'){
    document.querySelectorAll('[data-filter]').forEach(button=>{
      if(button.tagName!=='BUTTON')return;
      button.addEventListener('click',()=>{
        const selected=button.dataset.filter;
        document.querySelectorAll('.bench-filters button').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
        document.querySelector('.project-bench').dataset.filter=selected;
        let count=0;
        document.querySelectorAll('.bench-project').forEach(item=>{item.hidden=selected!=='all'&&item.dataset.category!==selected;if(!item.hidden)count++;});
        document.querySelector('.bench-count').textContent=`Showing ${count} ${count===1?'thing':'things'} from my workbench.`;
      });
    });
  }
  if(document.querySelector('#visitor-type')){
    const select=document.querySelector('#visitor-type');
    const paths=concept==='world' ? studioPaths : invitationPaths;
    const briefSelect=document.querySelector('#brief-type');
    const updatePath=value=>{
      const path=paths[value];
      select.value=value;
      briefSelect.value=path.briefType || value;
      document.querySelector('#visitor-pronoun').textContent=path.pronoun || 'We’re';
      document.querySelector('#visitor-ambition').textContent=`${path.ambition}.`;
      document.querySelector('#invitation-response-title').textContent=path.title;
      document.querySelector('#invitation-response-copy').textContent=path.description;
      const workLink=document.querySelector('.invitation-work-link');
      if(concept!=='world') workLink.dataset.project=path.project;
      if(concept==='world') {
        const destinations={brand:'/brand-partnerships',agency:'/workshops',vc:'/workshops',founder:'/executive-advisory',executive:'/executive-advisory'};
        workLink.href=`${live}${destinations[value]}`;
        workLink.textContent=['agency','vc'].includes(value) ? 'See the workshop agenda' : ['founder','executive'].includes(value) ? 'Explore the 90-day engagement' : 'See the approach';
      }
      document.querySelector('#brief-context-label').textContent=path.question;
      document.querySelector('#brief-status').textContent='';
    };
    select.addEventListener('change',()=>updatePath(select.value));
    briefSelect.addEventListener('change',()=>updatePath(briefSelect.value));
    document.addEventListener('click',event=>{
      const link=event.target.closest('[data-inquiry]');
      if(!link || !Object.hasOwn(paths,link.dataset.inquiry)) return;
      updatePath(link.dataset.inquiry);
      if(dialog.open) dialog.close();
      briefSelect.focus({preventScroll:true});
    });
    updatePath('brand');
    const initialInquiry=new URLSearchParams(window.location.search).get('inquiry');
    if(initialInquiry && Object.hasOwn(paths,initialInquiry)) updatePath(initialInquiry);
    document.querySelector('#brief-form').addEventListener('submit',event=>{
      event.preventDefault();
      const path=paths[select.value];
      const company=document.querySelector('#brief-company').value.trim();
      const context=document.querySelector('#brief-context').value.trim();
      const timing=document.querySelector('#brief-timing').value.trim();
      if(!context){document.querySelector('#brief-context').focus();return;}
      const body=`Hi Naya,\n\n${path.pronoun || 'We’re'} ${path.phrase} looking to ${path.ambition}.\n${company?`\nCompany / project: ${company}\n`:''}\n${context}\n${timing?`\nTiming: ${timing}\n`:''}\nI’d love to discuss working together.\n`;
      const subject=paths[briefSelect.value].subject;
      window.location.href=`${email(subject)}&body=${encodeURIComponent(body)}`;
      document.querySelector('#brief-status').textContent='Your email app will open the draft. Nothing has been sent from this page. You can also email naya@bfepartnerships.com directly.';
    });
  }
}
