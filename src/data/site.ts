// All copy for the page. Brand voice: warm, short, a bit cheeky. City-neutral, always.
// Never: users, match, lonely, swipe, singles. No em or en dashes in visible text.

export const site = {
  name: 'Strangers for Now',
  title: 'Strangers for Now | Come as a stranger. Leave with a crew.',
  description:
    'Get placed in a crew of 10 to 12 strangers for an 8-week season. One planned quest a week: bouldering, dumpling night, a sunrise hike, games night. Plans first. Friends follow.',
  appUrl: 'https://strangers-for-now.pages.dev',
};

export const nav = [
  { href: '#how', label: 'How it works' },
  { href: '#season', label: 'The season' },
  { href: '#price', label: 'Price' },
  { href: '#faq', label: 'FAQ' },
];

export const beats = [
  { line: '12 strangers.', note: 'Placed together by what you like and the night you are free.' },
  { line: 'One plan a week.', note: 'We plan it and book it. You just show up.' },
  { line: 'Eight weeks.', note: 'Same faces every week. That is the whole trick.' },
];

export const familiar = [
  'You moved for work and your group chat is mostly your mum.',
  'Your friends all coupled up. Brunch is now a double date.',
  'You said “we should hang out” to someone in 2024. Still waiting.',
  'You have a hobby you have never told anyone about.',
  'Your weeknights are a streaming queue with opinions.',
];

export const steps = [
  {
    title: 'Get placed',
    text: 'Answer a few quick questions about what you are into and which night works. We put you in a crew of 10 to 12 people, aged 20 to 45.',
  },
  {
    title: 'Show up to quest night',
    text: 'One planned quest a week, same night, same crew. Beginners are the default, so nobody has to be good at it.',
  },
  {
    title: 'Start a side quest',
    text: 'Want more? Anyone in the crew can start a small plan of their own. Coffee before work, a gig, a dog walk.',
  },
  {
    title: 'Week 8 is the Wrap',
    text: 'The season ends with a wrap party and a recap card made to be shared. What happens next is the crew’s call.',
  },
];

export type Quest = { week: number; name: string; kind: string; icon: string; color: string };

export const season: Quest[] = [
  { week: 1, name: 'Bouldering', kind: 'Active', icon: 'bouldering', color: 'cobalt' },
  { week: 2, name: 'Dumpling night', kind: 'Food', icon: 'dumplings', color: 'tangerine' },
  { week: 3, name: 'Block printing', kind: 'Culture', icon: 'block-printing', color: 'violet' },
  { week: 4, name: 'Games night', kind: 'Chill', icon: 'board-games', color: 'mint' },
  { week: 5, name: 'Sunrise hike', kind: 'Outdoors', icon: 'sunrise-hike', color: 'marigold' },
  { week: 6, name: 'Trivia night', kind: 'Chill', icon: 'trivia', color: 'mint' },
  { week: 7, name: 'Crew’s choice', kind: 'Crew vote', icon: 'crew-vote', color: 'pink' },
  { week: 8, name: 'The Wrap', kind: 'Party', icon: 'wrap-party', color: 'tomato' },
];

export const crewNotes = [
  {
    title: 'Same people, every week.',
    text: 'Friendship is mostly repetition. Eight nights with the same faces does what one big mixer never can.',
  },
  {
    title: 'Every crew has a captain.',
    text: 'A captain and a co-captain say hello first, start the ice-breakers and check in on people. They never book venues or handle money. That part is on us.',
  },
  {
    title: 'Miss a week? Still your crew.',
    text: 'Life happens. You keep your spot and your people, and we never move you to another crew without asking.',
  },
];

export const price = {
  plans: [
    { amount: '$69', unit: 'a month', detail: 'for 2 months', note: 'Two payments, then it stops.' },
    { amount: '$129', unit: 'once', detail: 'for the season', note: 'Pay once and save $9.', badge: 'Save $9' },
  ],
  included: ['Getting placed in your crew', 'Eight planned quests', 'A captain and co-captain', 'Side quests and the Wrap'],
  small: [
    'Not a subscription. Two payments at most, then it stops.',
    'You pay your own activity costs at the venue.',
    'Full refund before Quest 1 or within 48 hours after it. After that, credit.',
    'Money tight? Ask for a $49 seat. No questions asked.',
    'Prices plus HST where it applies.',
  ],
};

export const faq = [
  {
    q: 'Is this a dating thing?',
    a: 'No. It is friends, not dates. Crews are groups of 10 to 12 people doing something together, and the whole thing is built around the plan, not around pairing people off.',
  },
  {
    q: 'Do I need to be good at bouldering, or anything?',
    a: 'Nobody has to be good at it. Quests are picked so beginners feel at home, and the activity is mostly the excuse.',
  },
  {
    q: 'Who will be in my crew?',
    a: 'Adults aged 20 to 45 who are free on the same night and like some of the same things. People new to the area, people whose friends all coupled up, people who just want more going on in their week.',
  },
  {
    q: 'What if I miss a week?',
    a: 'Your crew stays the same. You keep your spot, and someone will probably text to ask where you were.',
  },
  {
    q: 'What does the price cover, and what do I pay on the night?',
    a: 'The season fee covers placement, the planning and booking of eight quests, your captains, side quests and the Wrap. Activity costs, like a day pass or your share of the dumplings, are paid by you at the venue.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Yes. You get a full refund before Quest 1 or within 48 hours after it. After that we give credit toward a future season.',
  },
  {
    q: 'Can I try the app?',
    a: 'Yes. Get placed opens the Strangers for Now app preview, so you can see your crew, your season and quest night before the first season starts.',
  },
];
