// Everything that is likely to change lives here: links, copy lists, placeholders.
// An empty string means "not available yet"; the page leaves that link out.

const currentSite = 'https://dylanholveyfitness.com';

export const site = {
  name: 'Dylan Holvey Fitness',
  description:
    'Online fitness and nutrition coaching tailored to your goals and your life.',

  // Dylan's existing coaching application (Google Form).
  applyUrl: 'https://forms.gle/Nq1dDDrATAUWHgzM9',

  // These pages haven't been redesigned yet, so they point at the current site.
  // Switch each one to a local path ('/about/') when its new page exists.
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
  { label: 'Coaching', href: '/#services' },
  { label: 'Testimonials', href: '/#testimonials' },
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

// `icon` names a file in src/assets/icons (Phosphor Icons, light style).
export const services = [
  {
    icon: 'barbell',
    title: 'Custom workout program',
    text: 'Built around your goals, schedule and equipment. Updated as you get stronger.',
  },
  {
    icon: 'bowl-food',
    title: 'Nutrition guidance',
    text: 'Simple targets and habits that fit how you already eat, so it lasts.',
  },
  {
    icon: 'chats-circle',
    title: 'Access to Dylan',
    text: 'Message Dylan directly with questions about training, food or form.',
  },
  {
    icon: 'calendar-check',
    title: 'Accountability',
    text: 'Weekly check-ins to review your progress and adjust the plan.',
  },
];
