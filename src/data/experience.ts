const companies = {
  stripe: { name: 'Stripe', logo: '/logos/stripe.svg' },
  oracle: { name: 'Oracle', logo: '/logos/oracle.svg' },
  apple: { name: 'Apple', logo: '/logos/apple.svg' },
  ibm: { name: 'IBM', logo: '/logos/ibm.svg' },
} as const;

interface IndustryRole {
  company: keyof typeof companies;
  title: string;
  team?: string;
  location: string;
  period: string;
  highlights: string[];
}

const roles: IndustryRole[] = [
  {
    company: 'stripe',
    title: 'Machine Learning Engineering Intern',
    team: 'Fraud Detection Engineering',
    location: 'New York, NY',
    period: 'June–August 2026',
    highlights: [
      'Developed a model that combines multitask and transfer learning for fraud detection, with separate prediction heads for different merchant populations.',
      'Designed a real-time serving pipeline that routes transactions to the appropriate prediction head and publishes fraud scores through Kafka.',
      'Traced weak learning in one merchant population to class imbalance. Reweighting positive examples improved performance across populations, especially for the affected group.',
      'Proposed using data valuation and active learning to select examples for human annotation and model retraining.',
    ],
  },
  {
    company: 'oracle',
    title: 'Research Intern',
    team: 'Machine Learning Research Group',
    location: 'Burlington, MA',
    period: 'May–August 2022',
    highlights: [
      'Developed a named entity extraction system for Oracle Intelligent Document Recognition.',
      'Added two-dimensional positional embeddings so the model could use document layout.',
      'Extended the BERT tokenizer with special tokens to keep numerical values from splitting into fragments.',
      'Improved F1 scores for 29 of 36 entity types compared with a conditional random field baseline.',
    ],
  },
  {
    company: 'oracle',
    title: 'Research Intern',
    team: 'Machine Learning Research Group',
    location: 'Burlington, MA',
    period: 'May–August 2021',
    highlights: [
      'Pretrained BERT models using Oracle’s internal toolkit.',
      'Built probes to test what BERT models learned about language and factual knowledge.',
      'Evaluated the models on GLUE benchmarks with the jiant toolkit.',
    ],
  },
  {
    company: 'apple',
    title: 'Software Engineering Intern',
    location: 'Cupertino, CA',
    period: 'May–August 2019',
    highlights: [
      'Built a Python desktop application that simulates the host stack of third-party Bluetooth Low Energy devices.',
      'Wrote a scraper to populate MongoDB with Bluetooth SIG specifications.',
      'Used an internal Python framework to send Host Controller Interface commands to a Bluetooth controller.',
      'Simulated a Bluetooth GATT server using the specifications database and controller commands.',
    ],
  },
  {
    company: 'ibm',
    title: 'Software Engineering Intern',
    location: 'Raleigh, NC',
    period: 'May–August 2018',
    highlights: [
      'Wrote end-to-end interface tests for Watson Content Hub using Protractor.',
      'Automated API tests in staging and production with JavaScript and TypeScript.',
      'Configured Jenkins jobs for builds that used Docker and npm registries.',
    ],
  },
];

export const experience = roles.map(role => ({
  ...role,
  company: companies[role.company],
}));
