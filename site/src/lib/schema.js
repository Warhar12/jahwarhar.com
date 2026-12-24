// One source of truth for structured data (schema.org).
// Every page gets the same WebSite + Person nodes (linked by @id), plus a node for the page itself.
// To change what Google knows about Dr J (job title, profiles, topics), edit PERSON below.
const SITE = 'https://jahwarhar.com';
export const PERSON_ID = `${SITE}/#person`;
export const WEBSITE_ID = `${SITE}/#website`;

export const PERSON = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Jahwarhar Izuan Abdul Rashid',
  alternateName: ['Dr J', 'Dr. Jahwarhar Izuan', 'warhar'],
  honorificPrefix: 'Dr.',
  url: `${SITE}/`,
  image: `${SITE}/assets/img/photos/portrait-studio.jpg`,
  jobTitle: 'Senior Lecturer and Deputy Dean (Academic & Undergraduate)',
  worksFor: { '@type': 'CollegeOrUniversity', name: 'Universiti Pertahanan Nasional Malaysia', alternateName: 'National Defence University of Malaysia (UPNM)', url: 'https://upnm.edu.my' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Universiti Putra Malaysia' },
    { '@type': 'CollegeOrUniversity', name: 'Universiti Kebangsaan Malaysia' },
  ],
  knowsAbout: ['Microbiology', 'Electrochemical biosensors', 'Colorimetric sensors', 'Gut microbiome', 'Human biomarkers', 'Mental health biomarkers', 'Probiotics', 'Digital biology', 'Molecular docking'],
  identifier: [
    { '@type': 'PropertyValue', propertyID: 'ORCID', value: '0000-0002-2071-4954' },
    { '@type': 'PropertyValue', propertyID: 'Scopus Author ID', value: '51764232100' },
    { '@type': 'PropertyValue', propertyID: 'ResearcherID', value: 'J-1534-2019' },
  ],
  sameAs: [
    'https://orcid.org/0000-0002-2071-4954',
    'https://scholar.google.com/citations?user=XlFW8UIAAAAJ',
    'https://www.scopus.com/authid/detail.uri?authorId=51764232100',
    'https://www.webofscience.com/wos/author/rid/J-1534-2019',
    'https://www.linkedin.com/in/jahwarhar-izuan-abdul-rashid-phd-703aa141/',
    'https://www.tiktok.com/@warhar12',
    'https://www.instagram.com/warhar35/',
    'https://www.threads.com/@warhar35',
    'https://www.youtube.com/@warhar12',
  ],
};

export const WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE}/`,
  name: 'Jahwarhar',
  alternateName: ['jahwarhar.com', 'Dr. Jahwarhar Izuan Abdul Rashid'],
  inLanguage: ['en', 'ms'],
  publisher: { '@id': PERSON_ID },
};

// pageType: 'ProfilePage' (home only), 'CollectionPage' (lists of posts) or 'WebPage' (default).
export function graphFor({ pageType = 'WebPage', url, title, description, lang }) {
  const page = {
    '@type': pageType, '@id': `${url}#webpage`, url, name: title, inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID }, about: { '@id': PERSON_ID },
  };
  if (description) page.description = description;
  if (pageType === 'ProfilePage') page.mainEntity = { '@id': PERSON_ID };
  return { '@context': 'https://schema.org', '@graph': [WEBSITE, PERSON, page] };
}

// Links an article's author and site to the shared nodes, and fills dateModified.
export function linkArticle(obj) {
  if (!obj || !/Posting|Article/.test(obj['@type'] || '')) return obj;
  obj.author = { '@type': 'Person', '@id': PERSON_ID, name: PERSON.name, url: PERSON.url };
  obj.publisher = { '@id': PERSON_ID };
  obj.isPartOf = { '@id': WEBSITE_ID };
  if (!obj.dateModified && obj.datePublished) obj.dateModified = obj.datePublished;
  return obj;
}
