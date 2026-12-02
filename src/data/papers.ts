import { saliency, syntax, type SaliencyData, type SyntaxData } from './visuals';

type Visual = { kind: 'saliency'; data: SaliencyData } | { kind: 'syntax'; data: SyntaxData };

export interface PaperLink {
  kind: 'proceedings' | 'journal' | 'preprint' | 'paper' | 'code' | 'explainer';
  label: string;
  href: string;
}

export interface Paper {
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  status?: string;
  takeaway: string;
  abstract?: string;
  links: PaperLink[];
  bibtex?: string;
  explainer?: {
    name: string;
    topic: string;
    description: string;
    problem: string;
    findings: string[];
    visual: Visual;
  };
}

const authors = ['Dane Williamson', 'Yangfeng Ji', 'Matthew Dwyer'];

export const papers: Paper[] = [
  {
    slug: 'lace',
    title: 'LACE: Locality-Aware Complexity Estimation',
    authors: ['Dane Williamson', 'Caroline Gihlstorf', 'Yangfeng Ji'],
    venue: 'Findings of ACL: EACL',
    year: 2027,
    status: 'Accepted, forthcoming',
    takeaway: 'LACE measures how sentence structure adds to processing difficulty beyond what sentence length alone can explain.',
    abstract: 'LACE-Core estimates the cost of maintaining and connecting syntactic dependencies. LACE-Full also accounts for new entities introduced in the text. LACE-Full aligns more closely with human judgments of text simplification, while LACE-Core better isolates structural difficulty from sentence length.',
    links: [
      { kind: 'paper', label: 'PDF', href: 'https://openreview.net/pdf?id=YgdPu6JNTm' },
      { kind: 'code', label: 'Code', href: 'https://github.com/dwil2444/DLT_Benchmarking' },
      { kind: 'explainer', label: 'Explainer', href: '#lace-abstract' },
    ],
    bibtex: `@inproceedings{williamson2027lace,
  title = {{LACE}: Locality-Aware Complexity Estimation},
  author = {Williamson, Dane and Gihlstorf, Caroline and Ji, Yangfeng},
  booktitle = {Findings of the Association for Computational Linguistics: EACL 2027},
  year = {2027},
  note = {Accepted, forthcoming}
}`,
  },
  {
    slug: 'ifac-vae-outlier-detection',
    title: 'Enhancing safety and regulatory robustness in neural network-based artificial pancreas system via variational autoencoder outlier detection',
    authors: ['Jiaxin (Olivia) Shen', 'Alberto Castillo', 'Dane Williamson', 'Anas El Fathi', 'Marc D. Breton'],
    venue: 'IFAC Journal of Systems and Control',
    year: 2026,
    takeaway: 'A variational autoencoder helps flag unfamiliar inputs that could cause a neural network to make unreliable insulin dosing predictions.',
    abstract: 'The study evaluates a filter for unusual inputs using clinical trial and simulation data. For outliers that slipped through, the neural network’s dosing recommendations deviated less from the reference controller with the autoencoder filter than with a logistic regression filter.',
    links: [{ kind: 'journal', label: 'Journal', href: 'https://www.sciencedirect.com/science/article/pii/S246860182600091X' }],
    bibtex: `@article{shen2026enhancing,
  title = {Enhancing safety and regulatory robustness in neural network-based artificial pancreas system via variational autoencoder outlier detection},
  author = {Shen, Jiaxin (Olivia) and Castillo, Alberto and Williamson, Dane and {El Fathi}, Anas and Breton, Marc D.},
  journal = {IFAC Journal of Systems and Control},
  year = {2026},
  volume = {38},
  pages = {100451},
  doi = {10.1016/j.ifacsc.2026.100451}
}`,
  },
  {
    slug: 'case-saliency',
    title: 'CASE: Contrastive Activation for Class-Sensitive Explanations',
    authors,
    venue: 'Machine Learning',
    year: 2026,
    takeaway: 'A saliency map can look plausible even when it highlights the same evidence for competing classes. CASE makes those explanations more class specific.',
    abstract: 'The authors test whether attribution methods produce distinct maps for different labels on the same image. Several methods show high agreement across labels, datasets, and architectures. The paper introduces a contrastive method and evaluates class sensitivity alongside fidelity under input perturbation.',
    links: [
      { kind: 'journal', label: 'Journal', href: 'https://doi.org/10.1007/s10994-026-07169-w' },
      { kind: 'preprint', label: 'arXiv', href: 'https://arxiv.org/abs/2506.07327' },
      { kind: 'paper', label: 'PDF', href: 'https://arxiv.org/pdf/2506.07327' },
      { kind: 'code', label: 'Code', href: 'https://github.com/dwil2444/case-saliency' },
    ],
    bibtex: `@article{williamson2026case,
  title = {{CASE}: Contrastive Activation for Class-Sensitive Explanations},
  author = {Williamson, Dane and Ji, Yangfeng and Dwyer, Matthew},
  journal = {Machine Learning},
  year = {2026},
  doi = {10.1007/s10994-026-07169-w}
}`,
    explainer: {
      name: 'Contrastive saliency',
      topic: 'Model explanations',
      description: 'Compare what two predictions highlight in the same image.',
      problem: 'Suppose a model considers both “sailboat” and “motorboat” for the same image. A map that lights up the hull for both classes tells us where the boat is. Comparing the classes can isolate the evidence that favors one label, such as a sail or a motor.',
      findings: [
        'Several commonly used saliency methods produced similar maps for competing labels on the same input.',
        'The study observed this behavior across multiple architectures and datasets.',
        'CASE surfaced more class-specific evidence while preserving fidelity in the reported perturbation tests.',
      ],
      visual: { kind: 'saliency', data: saliency },
    },
  },
  {
    slug: 'syntactic-blind-spots',
    title: 'Syntactic Blind Spots: How Misalignment Leads to LLMs’ Mathematical Errors',
    authors: ['Dane A Williamson', 'Yangfeng Ji', 'Matthew B. Dwyer'],
    venue: 'MathNLP at EMNLP',
    year: 2025,
    takeaway: 'Rewording a math problem can change whether a language model solves it, even when the numbers and required reasoning stay the same.',
    abstract: 'The study rephrases incorrectly answered math problems using sentence structures drawn from correctly answered examples. The authors measure syntactic complexity with Dependency Locality Theory and examine how that complexity relates to errors across datasets.',
    links: [
      { kind: 'proceedings', label: 'Proceedings', href: 'https://aclanthology.org/2025.mathnlp-main.1/' },
      { kind: 'paper', label: 'PDF', href: 'https://aclanthology.org/2025.mathnlp-main.1.pdf' },
      { kind: 'code', label: 'Code', href: 'https://github.com/dwil2444/syntactic-blind-spots' },
    ],
    bibtex: `@inproceedings{williamson-etal-2025-syntactic,
  title = {Syntactic Blind Spots: How Misalignment Leads to {LLM}s' Mathematical Errors},
  author = {Williamson, Dane A and Ji, Yangfeng and Dwyer, Matthew B.},
  booktitle = {Proceedings of the 3rd Workshop on Mathematical Natural Language Processing},
  year = {2025},
  pages = {1--14},
  doi = {10.18653/v1/2025.mathnlp-main.1}
}`,
    explainer: {
      name: 'Syntactic blind spots',
      topic: 'Reasoning robustness',
      description: 'Change the wording of a math problem and compare the outcomes.',
      problem: 'A word problem can express the same arithmetic several ways. If a model solves one version and misses another, comparing the pair helps diagnose how the wording shaped the response.',
      findings: [
        'Rephrasing questions using structures from correctly answered examples often recovered correct answers.',
        'The authors found an association between higher syntactic complexity scores and higher failure rates across datasets.',
      ],
      visual: { kind: 'syntax', data: syntax },
    },
  },
  {
    slug: 'hierarchical-vae-allocation',
    title: 'Optimizing Latent Dimension Allocation in Hierarchical VAEs: Balancing Attenuation and Information Retention for OOD Detection',
    authors,
    venue: 'arXiv preprint',
    year: 2025,
    takeaway: 'How a hierarchical VAE splits its latent capacity across layers affects how well it detects unfamiliar inputs.',
    abstract: 'The authors use information theory to model the tradeoff between attenuation and retained information under a fixed latent budget. They prove the existence of an optimal allocation ratio in their framework and report better detection when tuning that ratio across datasets and architectures.',
    links: [
      { kind: 'preprint', label: 'arXiv', href: 'https://arxiv.org/abs/2506.10089' },
      { kind: 'paper', label: 'PDF', href: 'https://arxiv.org/pdf/2506.10089' },
    ],
    bibtex: `@article{williamson2025latent,
  title = {Optimizing Latent Dimension Allocation in Hierarchical {VAEs}: Balancing Attenuation and Information Retention for {OOD} Detection},
  author = {Williamson, Dane and Ji, Yangfeng and Dwyer, Matthew},
  journal = {arXiv preprint arXiv:2506.10089},
  year = {2025}
}`,
  },
  {
    slug: 'creativity-hci',
    title: 'Do Humans STILL Have a Monopoly on Creativity or Is Creativity Overrated?',
    authors: ['Gregory Cowart', 'Dane Williamson', 'Naha Farhat', 'Joon Suk Lee'],
    venue: 'HCI International',
    year: 2019,
    takeaway: 'In a small listening study, participants struggled to distinguish AI-generated music from music composed by people.',
    abstract: 'The study asked listeners to distinguish music by its source and explored their preconceptions about AI-generated music and the traits they associate with human creativity.',
    links: [{ kind: 'proceedings', label: 'Proceedings', href: 'https://doi.org/10.1007/978-3-030-22646-6_20' }],
    bibtex: `@inproceedings{cowart2019creativity,
  title = {Do Humans {STILL} Have a Monopoly on Creativity or Is Creativity Overrated?},
  author = {Cowart, Gregory and Williamson, Dane and Farhat, Naha and Lee, Joon Suk},
  booktitle = {Human-Computer Interaction. Perspectives on Design},
  year = {2019},
  pages = {288--298},
  doi = {10.1007/978-3-030-22646-6_20}
}`,
  },
];
