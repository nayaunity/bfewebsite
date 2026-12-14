// Customer-facing positioning for the selected Open Studio direction.
const studioOffers = [
  {
    label:'Brand partnerships', title:'Give people a reason to care.',
    copy:'Your product has a story beyond the feature list. I bring an engineer’s understanding and a creator’s point of view to content that shows people where your technology fits in their lives.',
    formats:'Product storytelling / Educational content / Creator-led campaigns',
    cta:'Talk about a brand partnership', subject:'Brand Partnership Inquiry', inquiry:'brand'
  },
  {
    label:'Workshops for agencies & VC teams', title:'Your leaders have something to say.',
    copy:'A half-day content workshop for the executives or founders you support, with a social audit for each participant. We connect their expertise to a practical content approach and show where AI can help. VC workshops bring together cohorts of 15 to 30 founders.',
    formats:'Agency client teams / Portfolio founders / Individual social audits. Ask about future agency licensing and team training.',
    cta:'Plan a workshop', subject:'Content Workshop Inquiry', inquiry:'agency'
  },
  {
    label:'1:1 content coaching', title:'Find your voice. Build your presence.',
    copy:'Three months of weekly 1:1 content coaching for founders and C-suite executives. We work on your ideas, your voice, and how to turn your expertise into content. Alongside the coaching, we build an AI system trained on your voice to help you scale the work.',
    formats:'Weekly 1:1 content coaching / Voice guide / AI system for scale / Shared support channel / Monthly results report',
    cta:'Discuss 1:1 coaching', subject:'Executive Content Coaching Inquiry', inquiry:'founder'
  },
  {
    label:'After coaching', title:'Keep the system working for you.',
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
    ambition:'help our clients’ leaders show up consistently',
    title:'Their expertise. A workable content habit.',
    description:'Start with a half-day content workshop and an individual social audit for each executive. For leaders who want deeper support, three months of 1:1 content coaching helps them develop their voice and content, with an AI system to scale it.',
    category:'Agency workshops & executive coaching', project:'editor',
    question:'Which client leaders are you supporting, what gets in the way of their content, and are you exploring a workshop or 1:1 support?'
  },
  founder: {
    pronoun:'I’m', phrase:'a founder', subject:'Founder Content Coaching Inquiry',
    ambition:'show up without content taking over my calendar',
    title:'Let’s turn your expertise into content.',
    description:'Three months of weekly 1:1 content coaching to develop your ideas, sharpen your voice, and build a consistent presence. We also build an AI system trained on your voice to help you scale your content.',
    category:'Founder content coaching', project:'editor',
    question:'What are you building, what do you want to be known for, and where does content currently get stuck?'
  },
  executive: {
    pronoun:'I’m', phrase:'an executive', subject:'Executive Content Coaching Inquiry',
    ambition:'make my expertise visible without adding another job',
    title:'A stronger presence. Still unmistakably you.',
    description:'Weekly 1:1 content coaching to turn your expertise into a clear point of view and content you want to put your name to. Over three months, we build your voice guide and an AI system to help you scale it.',
    category:'Executive content coaching', project:'editor',
    question:'What is your role, who do you want to reach, and what makes it hard to share your expertise consistently?'
  },
  vc: {
    pronoun:'We’re', phrase:'a VC firm', subject:'Portfolio Founder Workshop Inquiry',
    ambition:'help our portfolio founders turn expertise into visibility',
    title:'Give your founders a place to start.',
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
