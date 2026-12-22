// Everything that is likely to change lives here: links, copy lists, placeholders.
// An empty string means "not available yet"; the page leaves that link out.

// The home page's path: '/' normally, '/dhf/' on GitHub Pages. Start local links with it.
export const home = import.meta.env.BASE_URL.replace(/\/?$/, '/');

const currentSite = 'https://dylanholveyfitness.com';

export const site = {
  name: 'Dylan Holvey Fitness',
  description:
    'Online fitness and nutrition coaching tailored to your goals, built around your life.',

  // Dylan's existing coaching application (Google Form).
  applyUrl: 'https://forms.gle/Nq1dDDrATAUWHgzM9',

  // These pages haven't been redesigned yet, so they point at the current site.
  // Switch each one to a local path (`${home}about/`) when its new page exists.
  coachingUrl: `${currentSite}/online-coaching/`,
  aboutUrl: `${currentSite}/about-me/`,
  blogUrl: `${currentSite}/blog/`,

  // TODO: add when the Testimonials page exists. Shows "Read more client stories".
  testimonialsUrl: '',

  // TODO: add Dylan's profile URL. Links the follower count and adds a footer link.
  instagramUrl: '',
  instagramFollowers: '148K',

  // TODO: form endpoint from Dylan's email tool. Until then the form sends nothing
  // and tells the visitor so.
  signupAction: '',
  signupEmailField: 'email',
};

export const nav = [
  { label: 'Coaching', href: `${home}#services` },
  { label: 'Testimonials', href: `${home}#testimonials` },
  { label: 'About', href: site.aboutUrl },
  { label: 'Blog', href: site.blogUrl },
];

// TODO: placeholders. Replace with real client quotes and numbers before launch.
export const testimonials = {
  clientCount: 'xx',
  featured: {
    quote:
      '[Featured client quote in their own words, one or two sentences about what changed.]',
    name: '[First name], [age]',
    result: '[Down 22 lb] in [16] weeks',
  },
  short: {
    quote: '[Short client quote about the plan fitting their schedule.]',
    name: '[First name]',
    result: '[Result, e.g. first pull-up]',
  },
};

// TODO: confirm with Dylan that "24/7 Access" is accurate before launch.
export const services = ['Custom workouts', 'Nutrition guidance', '24/7 Access', 'Accountability'];

// TODO: example content for the phone in "The tools you need to succeed". Confirm with Dylan that it
// matches what clients really see in the app they use before launch.
export const phone = {
  caption: 'Example client week',
  workout: {
    day: 'Monday',
    title: 'Upper body',
    done: 2,
    exercises: [
      ['Dumbbell bench press', '3 × 10'],
      ['One-arm row', '3 × 10'],
      ['Shoulder press', '3 × 12'],
      ['Lateral raise', '3 × 15'],
      ['Plank', '3 × 45 sec'],
    ],
  },
  nutrition: {
    day: 'Today',
    title: 'Daily targets',
    targets: [
      { label: 'Protein', now: 110, goal: 150, unit: ' g' },
      { label: 'Calories', now: 1450, goal: 2200, unit: '' },
    ],
    meals: [
      ['Breakfast', 'Greek yogurt, oats, berries'],
      ['Lunch', 'Chicken and rice bowl'],
      ['Dinner', 'Salmon, potatoes, greens'],
    ],
  },
  messages: [
    { from: 'client', text: 'Squats feel off today. Should I swap them?' },
    { from: 'dylan', text: 'Go with goblet squats instead. Same sets and reps.' },
    { from: 'dylan', text: 'Send me a video of your first set.' },
    { from: 'client', text: 'On it, thanks!' },
  ],
  checkIn: {
    day: 'Week 4',
    title: 'Check-in',
    days: [true, false, true, true, false, true, false],
    rows: [
      ['Workouts', '4 of 4'],
      ['Protein target', '6 of 7 days'],
      ['Energy', 'Good'],
    ],
    next: 'Add 5 lb to your rows and keep protein where it is.',
  },
};
