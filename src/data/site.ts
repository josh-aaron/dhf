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

  testimonialsUrl: `${home}testimonials/`,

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
  { label: 'Testimonials', href: site.testimonialsUrl },
  { label: 'About', href: site.aboutUrl },
  { label: 'Blog', href: site.blogUrl },
];

export const coaching = {
  heading: 'Everything you need to succeed',
  // TODO: confirm with Dylan that support is one-on-one. (\u2060 keeps it on one line.)
  lead: 'Dylan’s online coaching program combines training, nutrition and one-\u2060on-\u2060one support to help you reach your goals.',
  // Each icon is a file in src/icons.
  services: [
    { name: 'Custom workouts', icon: 'barbell' },
    { name: 'Nutrition guidance', icon: 'bowl-food' },
    { name: 'Direct Access', icon: 'chats-circle' },
    { name: 'Accountability', icon: 'calendar-check' },
  ],
  // The app screen is one of Trainerize's own published images, with a sample person and numbers.
  // Its source is in the README.
  // TODO: get Trainerize's OK to use it, or swap in a screenshot from Dylan's own account.
  screenAlt:
    'Goals and habits in the Trainerize app: a daily calorie target with a protein, carb and fat split, a fitness goal at 39%, and a daily steps habit.',
};
