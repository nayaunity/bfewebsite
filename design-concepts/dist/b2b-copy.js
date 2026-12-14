// Customer-facing positioning for the selected Open Studio direction.
const studioOffers = [
  {
    label:'Brand partnerships', title:'Give people a reason to care.',
    copy:'Your product has a story beyond the feature list. I bring an engineer’s understanding and a creator’s point of view to content that shows people where your technology fits in their lives.',
    formats:'Product storytelling / Educational content / Creator-led campaigns',
    cta:'Talk about a brand partnership', subject:'Brand Partnership Inquiry', inquiry:'brand'
  },
  {
    label:'Workshops for agencies & VC teams', title:'Put your leaders’ expertise to work.',
    copy:'A half-day workshop to help the executives or founders you support turn their expertise into a credible public voice. Individual social audits connect their positioning to the buyers they need to reach, with AI supporting consistent execution. VC cohorts bring together 15 to 30 founders.',
    formats:'Agency client teams / Portfolio founders / Individual social audits. Ask about future agency licensing and team training.',
    cta:'Plan a workshop', subject:'Content Workshop Inquiry', inquiry:'agency'
  },
  {
    label:'1:1 content coaching', title:'Turn invisible expertise into a reason to choose you.',
    copy:'A 90-day engagement for founders and executives whose expertise should carry more weight in the market. We sharpen your point of view, connect it to the decisions your buyers face, and build an AI content team around your brand. Build the team in month one, hone what works in month two, and establish sustainable autonomous operations in month three.',
    formats:'Weekly 1:1 content coaching / Executive positioning & voice guide / Your AI content team / Shared support channel / Monthly results report',
    cta:'Discuss 1:1 coaching', subject:'Executive Content Coaching Inquiry', inquiry:'founder'
  },
  {
    label:'After coaching', title:'Protect the voice you’ve established.',
    copy:'Once your AI content team is trained, we can keep supporting it with monthly review and tuning. Prefer to run it yourself? We can discuss access to your trained system without ongoing team review.',
    formats:'For coaching graduates / Managed support or independent use',
    cta:'Discuss ongoing support', subject:'Ongoing AI Content Support Inquiry', inquiry:'support'
  }
];

const studioPaths = {
  brand: {
    pronoun:'We’re', phrase:'a brand', subject:'Brand Partnership Inquiry',
    ambition:'give people a reason to care about our product',
    title:'Let’s make the product mean something.',
    description:'Creator-led content that turns what your technology does into a story people can see themselves in. Built with technical understanding, creative judgment, and a community of 350K+ behind it.',
    category:'Brand partnerships', project:'shoot',
    question:'What are you launching, who do you want to reach, and what would make this partnership a success?'
  },
  agency: {
    pronoun:'We’re', phrase:'an agency', subject:'Agency Content Workshop Inquiry',
    ambition:'build trust in our clients’ leadership',
    title:'Their expertise. A stronger reason to trust.',
    description:'Start with a half-day workshop and an individual social audit for each executive. Clarify the perspective their buyers need to hear and how to communicate it. For deeper support, the 90-day engagement builds an AI content team to sustain that public voice.',
    category:'Agency workshops & executive coaching', project:'editor',
    question:'Which client leaders are you supporting, what gets in the way of their content, and are you exploring a workshop or 1:1 support?'
  },
  founder: {
    pronoun:'I’m', phrase:'a founder', subject:'Founder Content Coaching Inquiry',
    ambition:'make my expertise an advantage for my business',
    title:'Give buyers a reason to believe in your thinking.',
    description:'Your perspective can help buyers understand why your company belongs in the conversation. Over 90 days, we sharpen that perspective, build your AI content team, and establish a consistent public voice that reflects your judgment.',
    category:'Founder content coaching', project:'editor',
    question:'What are you building, what do you want to be known for, and where does content currently get stuck?'
  },
  executive: {
    pronoun:'I’m', phrase:'an executive', subject:'Executive Content Coaching Inquiry',
    ambition:'shape how the market understands my expertise',
    title:'Your judgment deserves a wider audience.',
    description:'Make your expertise visible to the people weighing important business decisions. The 90-day engagement develops your positioning and public voice, then builds an AI content team that keeps your branding and judgment consistent as you scale.',
    category:'Executive content coaching', project:'editor',
    question:'What is your role, who do you want to reach, and what makes it hard to share your expertise consistently?'
  },
  vc: {
    pronoun:'We’re', phrase:'a VC firm', subject:'Portfolio Founder Workshop Inquiry',
    ambition:'help our portfolio founders earn buyer confidence',
    title:'Put founder expertise in front of the right buyers.',
    description:'A half-day content workshop for 15 to 30 portfolio founders, with individual social audits. Founders who want hands-on support can continue into 1:1 content coaching, with the option for your firm to sponsor it.',
    category:'VC portfolio workshops', project:'editor',
    question:'How many portfolio founders would take part, what do they need help with, and are you considering a workshop or sponsored coaching?'
  },
  support: {
    pronoun:'I’m', phrase:'a coaching graduate', subject:'Ongoing Content Support Inquiry',
    ambition:'keep my content system working for me',
    title:'Keep the momentum. Make the system yours.',
    description:'After coaching, continue with monthly review and tuning or use your trained AI system independently. We can find the level of support that fits the way you work.',
    category:'Support after coaching', project:'editor',
    question:'How is your content system working, and would you like ongoing review and tuning or to run it independently?'
  }
};
