// ============================================================
// EDIT THIS FILE to update everything on the site.

// ============================================================

export const profile = {
  name: 'Gabrielle Traina',
  headline: 'Information Systems | Product Management | Digital Marketing',
  bio: "I'm an Information Systems student at the University of Utah, minoring in Strategic Communication, with a passion for the intersection of technology, business strategy, and marketing. My experience spans product management, market research, digital marketing, and data analytics. I enjoy combining analytical thinking with creativity to build meaningful products and engaging experiences.",
  headshot: 'headshot.jpg',
  email: 'trainagabrielle16@gmail.com', 
  linkedin: 'https://www.linkedin.com/in/gabrielle-traina-5277bb264/',
  github: 'https://github.com/gabrielletraina',
  tiktok: 'https://www.tiktok.com/@gabrielletraina4',
}

export const about = {
  paragraphs: [
    "I like the part of a project where a messy problem starts to take shape: what do people actually need, what does the data say, and how do we tell that story well? Studying Information Systems gives me the structure to answer the first two. My Strategic Communication minor helps with the third.",
    "That mix has taken me from building product concepts to running social channels, and it sent me to Santiago, Chile, for a product management internship at Lab4U, an EdTech startup. Working there, and on international fellowship and study abroad programs since, taught me how much clear communication matters when people come from different contexts.",
  ],
  interests: [
    'Product management and innovation',
    'Business strategy and analytics',
    'Digital marketing and storytelling',
    'AI and emerging technologies',
    'International experiences and cross-cultural collaboration',
  ],
}

export const beyond = [
  { title: 'SSI Open Water Diver', text: 'Certified as an SSI Open Water Diver through Neptune Divers in Salt Lake City, Utah.', image: 'beyond-scuba.jpg', pos: '50% 55%', alt: 'Underwater photo of a scuba diver giving two shaka hand signs, with a Neptune Divers badge reading Welcome to the family' },
  { title: 'Piano', text: 'Played piano for about 10 years, including volunteering as a pianist at Intermountain Healthcare Riverton Hospital.', image: 'beyond-piano.jpg', pos: '38% 50%', alt: 'Gabrielle playing a black grand piano at a recital' },
  { title: 'International travel', text: 'Lived in both Florence, Italy and Santiago, Chile.', image: 'beyond-florence.jpg', pos: '50% 65%', alt: 'Gabrielle smiling in front of the Florence skyline and Duomo at sunset' },
]

export const caseStudies = [
  {
    id: 'adobe-ai-innovation',
    title: 'Adobe AI Innovation Challenge: Red Rocks NIL Platform',
    tags: ['Product Management', 'AI Innovation', 'UX/UI Design', 'NIL Strategy'],
    summary: 'An interactive NIL partnership platform prototype for the University of Utah Red Rocks Gymnastics program, built for the Adobe Red Rocks AI Innovation Challenge. The proposed solution focuses on expanding sponsorship opportunities, increasing NIL revenue potential, and simplifying collaboration between student-athletes and brands.',
    overview: 'The platform combines AI-assisted athlete storytelling, sponsor discovery, partnership management, and performance analytics to help athletes showcase their personal brands while enabling sponsors to identify partnership opportunities and evaluate their impact.',
    demoUrl: 'https://www.figma.com/proto/3ToxjGkewjYi7wbMirWNCf/Untitled?node-id=3-3&p=f&t=dLx9mQwLSyXG7lRH-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A3',
    presentationUrl: 'https://github.com/gabrielletraina/adobe-ai-innovation-challenge/blob/main/Presentation%20-%20Red%20Rocks.pdf',
    presentationNote: 'Explore the product strategy, proposed NIL revenue opportunities, platform features, and implementation approach behind the Red Rocks NIL platform.',
    cover: 'adobe-competition.jpg',
    coverAlt: 'Two students smiling in front of a David Eccles School of Business backdrop at the Adobe case competition',
    features: [
      { name: 'Athlete Story Studio', desc: 'AI-assisted tools to help athletes develop their personal brands and sponsorship content.' },
      { name: 'Sponsor Discovery', desc: 'Helps identify potential brand partnerships and sponsorship opportunities.' },
      { name: 'NIL Partnership Hub', desc: 'Centralizes partnership opportunities and sponsorship workflows.' },
      { name: 'Sponsor Impact Dashboard', desc: 'Provides visibility into partnership performance and engagement.' },
    ],
    sections: [
      ['Product development and design', 'Developed a clickable Figma prototype demonstrating athlete, sponsor, and administrative experiences. The concept emphasizes user-centered design, sponsorship revenue opportunities, and a scalable approach to NIL partnership management.'],
      ['Project status', 'Interactive concept prototype developed for the Adobe Red Rocks AI Innovation Challenge. Features and business outcomes represent proposed functionality rather than a commercially deployed platform.'],
    ],
    tools: ['Figma'],
    skills: ['Product Strategy', 'Product Management', 'UX/UI Prototyping', 'AI Innovation', 'Market Research', 'Sponsorship Strategy'],
    screenshots: [], // optional: [{ src: 'adobe-1.png', alt: 'Description' }] (shown only when filled in)
  },
]

export const research = {
  title: 'From App Reviews to Early Warnings',
  subtitle: 'Evaluating LLMs as Organizational Sensing Systems: A Capital One Pilot Study',
  team: 'Gabrielle Traina and Kania Yu',
  program: 'IS Research Lab, University of Utah',
  status: 'Pilot Study',
  tags: ['Data Analytics', 'Artificial Intelligence', 'Research', 'Python', 'NLP', 'LLMs'],
  summary: 'Consumer app reviews contain valuable insights into customer experiences and potential service failures. This study evaluates whether LLMs can improve complaint classification and organizational sensing compared with traditional NLP methods.',
  poster: 'is-research-poster.jpg',
  posterAlt: 'Research poster titled From App Reviews to Early Warnings, with introduction, methods, results charts comparing a zero-shot LLM against Logistic Regression and SVM, conclusion, and references',
  objectives: ['Identify recurring issues in Capital One app reviews.', 'Compare LLMs with traditional NLP methods.', 'Evaluate the accuracy of model-generated organizational complaint signals.'],
  findings: [
    { stat: '72.5%', label: 'LLM exact-match accuracy', detail: 'Zero-shot LLM vs. 60.0% for Logistic Regression (adjusted p = 0.0016) and 63.5% for SVM (adjusted p = 0.0175), preliminary evidence of an LLM advantage under limited labeled-data conditions.' },
    { stat: '5 of 6', label: 'Complaint categories where the LLM led', detail: 'Strongest F1 scores in customer support (0.875), payments (0.769), and security verification (0.625). SVM performed best in app performance.' },
    { stat: 'r = 0.941', label: 'Daily complaint-rate tracking', detail: 'LLM-generated daily rates closely tracked human-labeled rates, reducing mean absolute error by 49.5% vs. Logistic Regression and 56.8% vs. SVM.' },
  ],
  methods: [
    ['Research design', 'Comparative model evaluation'],
    ['Data sources', 'Capital One Google Play reviews collected from November 12\u201322, 2026, based on review timestamps'],
    ['Data collection', '200 randomly sampled reviews independently labeled by two researchers. Inter-rater agreement reached 92.93%, with a mean Cohen\u2019s Kappa of 0.588'],
    ['Modeling', 'Zero-shot GPT-OSS-20B, TF-IDF Logistic Regression, and Support Vector Machine (SVM)'],
    ['Data analysis', 'Shared three-fold evaluation, exact McNemar tests, 10,000-iteration paired bootstrap, and daily complaint-rate analysis'],
  ],
  limits: 'Limited to 200 reviews, 11 days, and one company. Future research should expand historical coverage and validate early-warning effectiveness.',
}

export const experiences = [
  { id: 'la-content', role: 'Content Creator', org: 'University of Utah Learning Abroad', date: 'Spring 2026',
    blurb: 'Created Instagram Reels for University of Utah Learning Abroad during Spring 2026, including day-in-the-life videos from Santiago, Chile, a Patagonia travel video, a budgeting video, and an introduction to the content creator team.',
    connection: 'This role builds on my work as a Marketing & Outreach Peer Advisor with the same office: the peer advisor role covered outreach and campaigns, and this one focused on creating the content itself.' },
  { id: 'la-peer-advisor', role: 'Marketing & Outreach Peer Advisor', org: 'University of Utah Learning Abroad', date: '',
    blurb: 'Marketing and outreach campaigns, social media content, event promotions, poster and graphic design, and campus outreach initiatives.',
    highlight: 'Contributed to marketing and outreach initiatives supporting a 58% increase in annual Learning Abroad Fair attendance, from 790 to over 1,250 participants.' },
  { id: 'page-custom', role: 'Social Media Manager', org: 'Page Custom Supply LLC', date: '',
    blurb: 'Developed and managed social media accounts through content creation and audience engagement.',
    highlight: 'Achieved 1,066% follower growth through content creation and audience engagement.',
    bullets: [
      'Planned promotional giveaways, executed email marketing campaigns, and coordinated open house events in collaboration with the Marketing Director.',
      'Secured a customer subscription valued at $720 annually through direct sales and relationship building.',
    ] },
  { id: 'isa-journal', role: 'Marketing Internship', org: 'ISA Journal', date: '',
    blurb: 'Created study abroad vlogs for ISA Journal in Fall 2024, featuring excursions across Tuscany and Florence, Italy.' },
  { id: 'ciee', role: 'CIEE Leading Change in Latin America Fellowship', org: 'CIEE', date: '',
    tags: ['Digital Storytelling', 'Content Creation', 'International Experience'],
    blurb: 'Created TikTok videos and photo posts as a CIEE fellow in Santiago, Chile, sharing the study abroad experience through a first-month recap, an empanada class, a day trip to Isla Negra, tips for future students, and a last-day reflection.',
    link: { label: 'See more on TikTok', href: 'https://www.tiktok.com/@gabrielletraina4' } },
]

// To add work: copy an item below. expId = which experience it belongs to;
// category = Social Media | Video Production | Campaigns | Graphic Design;
// image = file in /public; youtube = video ID from a YouTube URL; link = URL to the content;
// platform = label shown on cards that have a link but no image (Instagram, TikTok...).
// It appears in its experience section AND the Creative Portfolio gallery.
export const categories = ['All Work', 'Social Media', 'Video Production', 'Campaigns', 'Graphic Design']

const L = 'University of Utah Learning Abroad'

// THUMBNAILS: match a picture to a post. Put the image file in /public, then add one line:
//   'ID FROM THE LINK': 'your-file-name.jpg',
// The ID is the last part of the link, e.g. instagram.com/reel/DOqoRCWDXtY/ -> 'DOqoRCWDXtY'
//                                      tiktok.com/@you/video/7597898864095530271 -> '7597898864095530271'
const thumbs = {
  // 'DOqoRCWDXtY': 'la-reel-1.jpg',
}
const ig = (id, expId, org, n, kind, category, path = 'reel', ratio = 'aspect-[9/16]') => ({
  id: `${expId}-${n}`, expId, category, type: `Instagram ${kind}`, title: `Instagram ${kind} ${n}`, org,
  desc: '', ratio, image: thumbs[id] || '', youtube: '', platform: 'Instagram', link: `https://www.instagram.com/${path}/${id}/`,
})
const ccReel = (id, image, title, alt) => ({
  id: `cc-${id}`, expId: 'la-content', category: 'Video Production', type: 'Instagram Reel', title, org: L,
  desc: '', ratio: 'aspect-[2/3]', image, alt, youtube: '', platform: 'Instagram', link: `https://www.instagram.com/reel/${id}/`,
})
const pa = (id, path, image, title, alt, category, type, ratio, desc = '') => ({
  id: `pa-${id}`, expId: 'la-peer-advisor', category, type, title, org: L, desc, ratio, image, alt,
  youtube: '', platform: 'Instagram', link: `https://www.instagram.com/${path}/${id}/`,
})
const pcs = (id, image, title, alt, category) => ({
  id: `pcs-${id}`, expId: 'page-custom', category, type: 'Instagram Reel', title, org: 'Page Custom Supply LLC',
  desc: '', ratio: 'aspect-[2/3]', image, alt, youtube: '', platform: 'Instagram', link: `https://www.instagram.com/reel/${id}/`,
})
const tt = (id, kind, image, title, alt) => ({
  id: `ciee-${id}`, expId: 'ciee', category: kind === 'photo' ? 'Social Media' : 'Video Production',
  type: kind === 'photo' ? 'TikTok photo post' : 'TikTok video', title, org: 'CIEE', desc: '', ratio: 'aspect-[3/4]',
  image, alt, youtube: '', platform: 'TikTok', link: `https://www.tiktok.com/@gabrielletraina4/${kind}/${id}`,
})

export const media = [
  // Content Creator, Spring 2026 (sorted by views, highest to lowest)
  ccReel('DblVXnUNbh8', 'cc-ditl-chile.jpg', 'Study Abroad DITL: Internship Edition, Chile', 'Video still reading Study Abroad DITL Internship Edition, Chile, showing a Santiago street lined with palm trees'),
  ccReel('DURijjGAW3z', 'cc-meet-creators.jpg', 'Meet our content creators: Lily & Gabrielle', 'Reel cover reading Meet our content creators, Lily and Gabrielle'),
  ccReel('DX7rhz3he9W', 'cc-day-in-the-life.jpg', 'Day in the Life: Studying Abroad in Santiago, Chile', 'Video still reading Day in the life, studying abroad in Santiago, Chile'),
  ccReel('DaD8r5xhmbS', 'cc-what-i-spend.jpg', 'What I Spend in a Day: Studying Abroad in Santiago, Chile', 'Video still reading What I spend in a day, studying abroad in Santiago, Chile, in a bedroom with a garden view'),
  ccReel('DUbDUqWjd00', 'cc-patagonia.jpg', 'Torres del Paine, Patagonia, Chile', 'Video still of Torres del Paine in Patagonia, Chile, with granite towers above a turquoise lake'),
  // Marketing & Outreach Peer Advisor (sorted by views, highest to lowest)
  pa('DOWD2pBjbxj', 'reel', 'mpa-fair-2025-poster.jpg', 'Learning Abroad Fair 2025 promotion', 'Reel still of a person sitting inside the red Utah U sculpture holding up the Learning Abroad Fair 2025 poster', 'Campaigns', 'Instagram Reel', 'aspect-[2/3]'),
  pa('DSLf46MFdYw', 'reel', 'mpa-nothing-crazy.jpg', '"I\'m just going to learn abroad, nothing crazy"', 'Reel still of a person with a suitcase walking through a glass door, captioned I\'m just going to learn abroad, nothing crazy', 'Video Production', 'Instagram Reel', 'aspect-[2/3]'),
  pa('DchJrAXSQ-e', 'reel', 'mpa-fair-announcement.jpg', 'Are you coming to the Learning Abroad Fair?', 'Reel still of the Marriott Library Plaza with tents and students, with text announcing the Learning Abroad Fair on September 9', 'Campaigns', 'Instagram Reel', 'aspect-[2/3]'),
  pa('DOqoRCWDXtY', 'reel', 'mpa-long-flight.jpg', 'Campus interview: who would you sit next to on a long flight?', 'Reel still of two people at an outdoor campus tent, with the question: If you could choose anyone to sit next to you on a long flight, who would it be and why?', 'Video Production', 'Instagram Reel', 'aspect-[2/3]'),
  pa('DcOntapGwpe', 'p', 'mpa-giveaway.jpg', 'Learning Abroad Giveaway', 'Instagram graphic titled Learning Abroad Giveaway with five winners, showing Cotopaxi packing cubes, a charging cord, and a cord organizer', 'Graphic Design', 'Instagram post', 'aspect-[4/5]', 'Giveaway graphic for five winners: a Cotopaxi packing cube, charging cord, and cord organizer.'),
  // Page Custom Supply (sorted by views, highest to lowest)
  pcs('DagVKBNTLU7', 'pcs-mixing-finish.jpg', 'Behind the scenes: mixing finish in the shop', 'Reel still of a drill mixing finish in a measuring cup on a shop workbench', 'Video Production'),
  pcs('Db3c5FozqVz', 'pcs-sivam-prep.jpg', 'Sivam Finish Prep', 'Reel still of a person sanding a wood cabinet door, captioned Sivam Finish Prep', 'Video Production'),
  pcs('DaDxwJETokY', 'pcs-custom-finish.jpg', 'Custom Finish for one of our cabinet shop partners', 'Reel still of a cream-finished shelf board on a spray stand with the Page Custom Supply logo', 'Video Production'),
  pcs('DZsU0gLTSDY', 'pcs-small-business.jpg', 'Small Business. Big heart. Local done right!', 'Reel still of two people at an outdoor open house table with a speaker and product boxes', 'Campaigns'),
  pcs('DMdRr8gpvWy', 'pcs-open-house.jpg', 'PCS Open House', 'Reel still of an outdoor open house tent with people serving food, captioned PCS Open House', 'Campaigns'),
  { id: 'pcs-price-match', expId: 'page-custom', category: 'Graphic Design', type: 'Promotional graphic', title: 'We Price Match', org: 'Page Custom Supply LLC', desc: 'Promotional graphic over a custom kitchen photo: get the best value every time, guaranteed.', ratio: 'aspect-[4/5]', image: 'pcs-price-match.jpg', alt: 'Promotional graphic reading We Price Match, Get the best value every time, guaranteed, with the Page Custom Supply logo over a walnut kitchen', link: '', youtube: '' },
  // ISA Journal
  { id: 'isa-1', expId: 'isa-journal', category: 'Video Production', type: 'YouTube video', title: 'Siena Excursion in Tuscany, Italy', org: 'ISA Journal', desc: 'ISA Study Abroad Vlog, Fall 2024. Gabrielle joins an ISA excursion to Siena in Italy\'s Tuscany region.', role: 'Video blogger', ratio: 'aspect-video', image: '', link: '', youtube: 'cd6T42VQM3I' },
  { id: 'isa-2', expId: 'isa-journal', category: 'Video Production', type: 'YouTube video', title: 'Boboli Gardens Excursion in Florence, Italy', org: 'ISA Journal', desc: 'ISA Study Abroad Vlog, Fall 2024.', role: 'Video blogger', ratio: 'aspect-video', image: '', link: '', youtube: 'jV2u0V6O-Ck' },
  { id: 'isa-3', expId: 'isa-journal', category: 'Video Production', type: 'YouTube video', title: 'Vespa Tour in Tuscany, Italy', org: 'ISA Journal', desc: 'ISA Study Abroad Vlog, Fall 2024.', role: 'Video blogger', ratio: 'aspect-video', image: '', link: '', youtube: '60BfP2cCVwc' },
  // CIEE fellowship (sorted by views, highest to lowest)
  tt('7611543792860089630', 'photo', 'ciee-5-things.jpg', '5 things I wish I knew before studying abroad in Santiago, Chile', 'Photo post titled 5 things I wish I knew before studying abroad in Santiago, Chile, over an outdoor restaurant patio'),
  tt('7602446774057323806', 'photo', 'ciee-isla-negra.jpg', 'Day trip to Isla Negra with CIEE Santiago, Chile', 'Photo post titled Day trip to Isla Negra with CIEE Santiago, Chile, showing a rocky Pacific coastline'),
  tt('7622661649345957151', 'video', 'ciee-last-day.jpg', 'Last day living in this house', 'Video still of a backyard with a pool, captioned last day living in this house, thank you CIEE Santiago'),
  tt('7604929565634432287', 'photo', 'ciee-first-month.jpg', 'What my first month abroad in Santiago, Chile has looked like', 'Photo post of a sunset over Santiago, Chile, titled What my first month abroad has looked like, with CIEE Study Abroad'),
  tt('7598256194532216094', 'video', 'ciee-empanada-class.jpg', 'Empanada Class', 'Video still of long tables set for an empanada class under a wooden pergola'),
]
