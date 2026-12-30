/* PROFILE — identity, contact links and hero copy.
   Everything here comes from the current CV. null = not rendered. */

export const profile = {
  name: 'Oğuzhan Kul',
  title: 'Junior Data Analyst',
  subtitle: 'MIS Graduate',

  /* Home headline, set in Fredoka. That font has no ğ, ş or İ. */
  headline: ['Junior', 'data analyst.'],

  /* Follows the name in the home intro. */
  lead: ', MIS graduate in İzmir, looking for an entry-level data or reporting role.',
  tools: ['SQL', 'Excel', 'Power BI', 'Python'],

  /* Used by the 3D book. */
  tagline: ['SQL, Excel,', 'Power BI and Python.'],
  intro: 'Management Information Systems graduate in İzmir. SQL, Excel, Power BI and Python.',

  location: 'İzmir, Türkiye',
  availability: { available: true, label: 'Looking for a data or reporting analyst role' },

  email: 'oguzhankul1290@gmail.com',
  github: 'https://github.com/Oguzhan-35',
  linkedin: 'https://www.linkedin.com/in/oğuzhan-kul-5936a341a',
  cvFile: 'assets/cv/oguzhan-kul-cv.pdf',

  /* Written record only. The absolute URLs live in index.html,
     robots.txt and sitemap.xml. */
  siteUrl: 'https://koestudio.vercel.app',
};

export const about = {
  /* Used by the 3D book. */
  paragraphs: [
    'MIS graduate in İzmir, looking for a data or reporting analyst role.',
    'Thesis: a survey of 500 people on anthropomorphism in AI, by a team of two.',
  ],
};
