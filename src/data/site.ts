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

export const services = ['Custom workouts', 'Nutrition guidance', 'Direct Access', 'Accountability'];

// Trainerize's own published images of its app, cut down to the screen, with sample people and
// numbers. The greeting and messages on the Direct Access screen are our own example, not a real
// client's. Sources are in the README.
// TODO: get Trainerize's OK to use these, or swap in screenshots from Dylan's own account.
export const phone = {
  caption: 'Example screens in the Trainerize app',
  alt: [
    'A workout in the Trainerize app: Chest, Back and Shoulders, 45 minutes, 15 exercises, with the equipment and instructions.',
    'A meal plan in the Trainerize app: daily calories, protein, carbs and fat against their goals, and an omelette suggested for breakfast.',
    'The home screen of the Trainerize app.',
    'Goals and habits in the Trainerize app: a daily calorie target with a protein, carb and fat split, a fitness goal at 39%, and a daily steps habit.',
  ],
  client: 'Steph',
  coach: 'Coach Dylan',
  messages: [
    { from: 'client', time: '10:01 AM', text: ['Squats feel off today. Should I swap them?'] },
    {
      from: 'coach',
      time: '10:03 AM',
      text: [
        'Go with goblet squats instead. Same sets and reps.',
        'Send me a video of your first set.',
      ],
    },
    { from: 'client', time: '10:04 AM', text: ['On it, thanks!'] },
  ],
};
