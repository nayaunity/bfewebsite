// The photograph stays untouched. All desktop layers are real, responsive HTML.
function toolPortrait() {
  const tools = [
    ['chatgpt', 'ChatGPT', 'svg'], ['claude', 'Claude', 'svg'],
    ['grok', 'Grok Bot', 'svg'], ['notion', 'Notion', 'svg'], ['canva', 'Canva', 'png']
  ];
  return `<figure class="tool-portrait">
    <div class="tool-portrait-scene">
      <img class="tool-portrait-photo" src="assets/naya-stairs.jpg" alt="Naya in a red suit on a sunlit staircase, surrounded by the tools she uses in her business" width="1984" height="2976" loading="lazy">
      <div class="tool-portrait-window tool-portrait-notes" aria-hidden="true"><div class="tool-portrait-bar"><span>● ● ●</span> a day in my studio</div><strong>Good ideas need<br><em>somewhere to go.</em></strong><p>✓ Shape the story</p><p>✓ Build the system</p><p>○ Make it sound like me</p></div>
      <div class="tool-portrait-window tool-portrait-prompt" aria-hidden="true"><div class="tool-portrait-bar"><span>● ● ●</span> work in progress</div><p>One idea. A few good tools.</p><strong>A very human<br><em>point of view.</em></strong><span class="tool-portrait-input">What are we making today? <b>↑</b></span></div>
      <ul class="tool-portrait-apps" aria-label="Tools I use every day">${tools.map(([key,name,extension])=>`<li class="tool-portrait-app tool-portrait-${key}"><img src="assets/tool-${key}.${extension}" alt="" width="80" height="80" loading="lazy"><span>${name}</span></li>`).join('')}</ul>
      <span class="tool-portrait-label">A few of my everyday tools.</span>
    </div>
    <figcaption>Nyaradzo, but you can call me <em>Naya.</em></figcaption>
  </figure>`;
}
