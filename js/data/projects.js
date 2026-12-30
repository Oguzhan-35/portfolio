/* PROJECTS — analysis work. The first entry is shown largest.
   Every number is taken from the README of the linked repository. */

/* Hero chart. Source: zomato-restaurant-analysis, docs/03-analysis-results.md, Q4. */
export const heroChart = {
  project: 'zomato-restaurant-analysis',
  title: 'Restaurants with online delivery, %',
  note: 'Zomato, India, by price range',
  bars: [['Budget', 16.3], ['Moderate', 44.8], ['Upscale', 35.8], ['Fine dining', 11.1]],
  highlight: ['Moderate'],
};

/* `bars`: two percentages compared on the page; the last one is highlighted. */
export const categories = { data: 'Data analysis' };

export const projects = [
  {
    id: 'zomato-restaurant-analysis',
    title: 'Zomato restaurants',
    category: 'data',
    date: '2026',
    summary: 'SQL analysis of 9,551 public listings.',
    bars: [['Unrated in India, with delivery', 4], ['Unrated in India, no delivery', 33]],
    highlights: [
      '430 Indian restaurants rated 4.0+ with 100+ votes offer no online delivery',
      'The top 10% of restaurants hold 65% of all votes',
    ],
    technologies: ['SQL', 'Python'],
    image: null,
    github: 'https://github.com/Oguzhan-35/zomato-restaurant-analysis',
    demo: null,
  },
  {
    id: 'support-desk-sla-analysis',
    title: 'Support desk SLA',
    category: 'data',
    date: '2026',
    summary: 'SQL analysis of 5,778 synthetic support tickets.',
    bars: [['Weekend share of all tickets', 14], ['Weekend share of late replies', 66]],
    highlights: [
      'First replies on time: 80.8% overall, 98.2% in weekday office hours',
      'Weekend tickets are 14% of volume but 66% of late first responses',
    ],
    technologies: ['SQL'],
    image: null,
    github: 'https://github.com/Oguzhan-35/support-desk-sla-analysis',
    demo: null,
  },
  {
    id: 'ba-portfolio-retail-analysis',
    title: 'E-commerce delivery and retention',
    category: 'data',
    date: '2026',
    summary: 'SQL analysis of a fictional retailer, synthetic data.',
    bars: [['Bought again, first order on time', 39], ['Bought again, first order 3+ days late', 7]],
    highlights: [
      '39.1% bought again when the first order was on time, 7.1% when it was 3+ days late',
      'November orders rose 19% on October while net revenue fell about 15%',
    ],
    technologies: ['SQL'],
    image: null,
    github: 'https://github.com/Oguzhan-35/ba-portfolio-retail-analysis',
    demo: null,
  },
];
