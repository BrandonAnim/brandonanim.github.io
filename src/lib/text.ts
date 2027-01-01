import saved from '../data/text.json';

// Built-in wording, used for any field left empty in the CMS.
const defaults = {
  menu: { work: 'Work', writing: 'Writing', about: 'About', contact: 'Contact', skipLink: 'Skip to content' },
  footer: { prompt: 'Got a brand to build or a story to tell?', cta: "Let's talk", hover: 'Say hi' },
  homepage: { seeAllWork: 'See all work', writingHeading: 'Writing', allPosts: 'All posts →', soundOn: 'Sound on', soundOff: 'Sound off' },
  work: { heading: 'Work', intro: '', back: '← All work', client: 'Client', role: 'Role', year: 'Year', focus: 'Focus', next: 'Next project' },
  writing: { heading: 'Writing', intro: '', back: '← All writing' },
  about: { button: 'Get in touch', experienceHeading: 'Experience' },
  notFound: { heading: 'Nothing here.', text: 'That page may have moved.', link: 'Head back home' },
};

type Text = typeof defaults;
const s = saved as Partial<{ [K in keyof Text]: Partial<Text[K]> }>;

function merge<K extends keyof Text>(key: K): Text[K] {
  const out = { ...defaults[key] } as Record<string, string>;
  const given = (s[key] ?? {}) as Record<string, unknown>;
  for (const [k, v] of Object.entries(given)) {
    if (typeof v === 'string' && (v.trim() !== '' || k === 'intro')) out[k] = v;
  }
  return out as Text[K];
}

export const text: Text = {
  menu: merge('menu'), footer: merge('footer'), homepage: merge('homepage'),
  work: merge('work'), writing: merge('writing'), about: merge('about'), notFound: merge('notFound'),
};
