export const site = {
  name: 'Dane Williamson',
  affiliation: 'University of Virginia · Computer Science',
  intro: 'I study how machine learning models make decisions and where those decisions break down.',
  bio: 'I’m a PhD student in Computer Science at the University of Virginia, advised by Yangfeng Ji and affiliated with the ILP Lab.',
  avatar: '/avatar.png',
  cv: '/cv.pdf',
  links: [
    { icon: 'email', label: 'Email', href: 'mailto:dw3zn@virginia.edu' },
    { icon: 'github', label: 'GitHub', href: 'https://github.com/dwil2444' },
    { icon: 'scholar', label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=CIJsx4UAAAAJ&hl=en' },
    { icon: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/dane-a-williamson/' },
  ] as const,
  academicLinks: [
    { label: 'Yangfeng Ji', href: 'https://yangfengji.net/' },
    { label: 'ILP Lab', href: 'https://uvanlp.org/' },
    { label: 'UVA Computer Science', href: 'https://engineering.virginia.edu/departments/computer-science' },
  ],
};

export const navigation = [
  { label: 'Research', href: '/#research' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Teaching', href: '/teaching/' },
  { label: 'Notes', href: '/posts/' },
  { label: 'CV', href: '/cv/' },
];

interface Course { title: string; terms: string; href?: string }
export const teaching: { institution: string; courses: Course[] }[] = [
  { institution: 'University of Virginia', courses: [
    { title: 'CS 6501-013 · Artificial Intelligence', terms: 'Spring 2024', href: 'https://yangfengji.net/uva-ai-undergrad/' },
    { title: 'CS 6501 · Natural Language Processing', terms: 'Fall 2023', href: 'https://yangfengji.net/uva-nlp-grad/' },
    { title: 'CS 4774 · Machine Learning', terms: 'Spring 2023', href: 'https://yangfengji.net/uva-ml-undergrad/' },
    { title: 'CS 6316 · Machine Learning', terms: 'Spring 2022', href: 'http://yangfengji.net/uva-ml-course/' },
  ] },
  { institution: 'Earlier courses', courses: [
    { title: 'CSCI 120 · Introduction to Computer Science', terms: 'Fall 2017, Spring 2018' },
    { title: 'CSCI 150/151 · Programming I and Lab', terms: 'Fall 2019, Spring 2020' },
    { title: 'CSCI 250/251 · Programming II and Lab', terms: 'Fall 2018, Spring 2020' },
    { title: 'CSCI 287 · Data Structures', terms: 'Fall 2019, Spring 2020' },
    { title: 'CSCI 296 · Web Programming', terms: 'Fall 2017, Spring 2018' },
  ] },
];

export const pillars = [
  { title: 'Model explanations', text: 'Test whether explanations reveal the evidence a model uses to distinguish competing predictions.' },
  { title: 'Reasoning robustness', text: 'Study how changes in wording affect language models’ ability to solve the same problem.' },
  { title: 'Representation learning', text: 'Design latent representations that help generative models recognize unfamiliar inputs.' },
];
