/* WEBSITES. `concept: true` prints a "Concept" label.
   Images are cached for a year: raise ?v= after replacing a file. */

export const websites = [
  {
    id: 'meydan-pide',
    name: 'Meydan Pide',
    concept: true,
    year: '2026',
    summary: 'Concept one-page site for a restaurant.',
    highlights: [
      'Menu with category filters',
      'Open or closed badge based on the current time',
      'Google Maps loads only after the visitor allows it',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'assets/img/websites/meydan-pide.jpg?v=2',
    url: 'https://meydan-pide.vercel.app',
    github: 'https://github.com/Oguzhan-35/meydan-pide',
  },
  {
    id: 'mekan-efes',
    name: 'Mekan Efes',
    concept: true,
    year: '2026',
    summary: 'Concept logo, site and QR menu for a bistro.',
    highlights: ['Menu page laid out for phones', 'Python script that generates the QR codes', 'Logo drawn for the project'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Python'],
    image: 'assets/img/websites/mekan-efes.jpg',
    url: 'https://mekan-efes.vercel.app',
    github: 'https://github.com/Oguzhan-35/mekan-efes',
  },
  {
    id: 'dachservice-langenhagen',
    name: 'Langenhagener Dach',
    concept: true,
    year: '2026',
    summary: 'Concept site in German for a roofing firm.',
    highlights: ['Five pages in one HTML file', 'Quote request composed as a WhatsApp message'],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: 'assets/img/websites/dachservice-langenhagen.jpg',
    url: 'https://dachservice-langenhagen.vercel.app',
    github: 'https://github.com/Oguzhan-35/dachservice-langenhagen',
  },
];
