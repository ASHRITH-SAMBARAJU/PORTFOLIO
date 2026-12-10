// Single source of truth for the portfolio's content.
// Edit text here; the components only handle layout.

export const SITE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ??
  "https://portfolio-zeta-sandy-63.vercel.app";

export const RESUME_PATH = "/ASHRITH%20SAMBARAJU.pdf";

export const profile = {
  name: "Ashrith Sambaraju",
  role: "AI / ML Engineer",
  location: "Hyderabad, India",
  email: "ashrithsambaraju@gmail.com",
  company: "Bharat Smart Services",
  summary:
    "I love taking AI ideas all the way to production: shaping the data, training and tuning the model, deploying it, and making sure it keeps working. Right now I ship ML systems at Bharat Smart Services, and I'm open to AI/ML engineering roles across domains.",
  rotating: ["production ML systems", "deep learning models", "LLM-powered tools", "MLOps pipelines"],
};

export const links = {
  github: "https://github.com/ASHRITH-SAMBARAJU",
  linkedin: "https://www.linkedin.com/in/ashrith-sambaraju",
  email: `mailto:${profile.email}`,
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: "25M+", label: "consumers served monthly by my classifier" },
  { value: "~200", label: "fine-grained meter-make classes" },
  { value: "94%", label: "accuracy in classification & OCR" },
  { value: "5", label: "ML projects on my MLOps platform" },
];

export const about = {
  // Ashrith's own bio from the earlier site, kept word for word except the first
  // sentence, which was updated from "aspiring Software Developer" to the current role.
  // The name is rendered bold by AboutSection.
  paragraphs: [
    "Hey! I’m Ashrith Sambaraju - an AI/ML Engineer who loves building intelligent systems end to end, from data and models to deployment, with a solid foundation in data structures and algorithms.",
    "I’m passionate about building AI-powered solutions that connect smart technologies with real-world usability. I enjoy collaborating in teams, turning innovative ideas into impactful solutions, and constantly growing my technical craft.",
    "Whether it’s contributing to meaningful projects or exploring new challenges, I’m always eager to make a difference through technology.",
    "Beyond tech, I unwind through sports, gaming, and on rare occasions diving into a good book. I believe in balancing curiosity and creativity, both in and out of code.",
  ],
  facts: [
    { k: "role", v: "AI / ML Engineer" },
    { k: "company", v: "Bharat Smart Services" },
    { k: "focus", v: "Machine Learning · Deep Learning · MLOps" },
    { k: "stack", v: "Python · PyTorch · AWS" },
    { k: "education", v: "B.Tech CSE (AI & ML), JNTUH · 7.93" },
    { k: "based_in", v: "Hyderabad, India" },
  ],
};

export type WorkProject = {
  title: string;
  metric?: string;
  /** Which animated illustration to show on the card. */
  visual?: "hpo" | "classify" | "ocr" | "cluster";
  points: string[];
  tech: string[];
};

export type Experience = {
  company: string;
  org?: string;
  role: string;
  period: string;
  location?: string;
  logo?: string;
  summary?: string;
  projects?: WorkProject[];
  points?: string[];
};

export const experience: Experience[] = [
  {
    company: "Bharat Smart Services",
    org: "Coral Innovations Pvt Ltd",
    role: "AI / ML Engineer",
    period: "Sep 2025 — Present",
    location: "Hyderabad",
    logo: "/logos/bss_logo.png",
    projects: [
      {
        title: "AI-Assisted MLOps Pipeline for Computer Vision Systems",
        visual: "hpo",
        metric: "5 CV projects",
        points: [
          "Architected a modular MLOps platform supporting 5 computer vision projects using ResNet-18 and 2-/4-class YOLOv5n models.",
          "Integrated Claude API and Optuna (TPE, MedianPruner) for AI-assisted hyperparameter search, protocol screening, automated tuning and baseline comparison.",
          "Built a custom experiment-management system with resumable training, checkpoint recovery, persistent Optuna studies, trial reporting and GPU/CPU/RAM monitoring.",
          "Developed a React + TypeScript dashboard with FastAPI for live HPO monitoring, experiment analytics, model comparisons and dataset integrity checks, including deduplication and cross-split leakage detection.",
        ],
        tech: ["Python", "PyTorch", "YOLOv5n", "Optuna", "Claude API", "FastAPI", "React", "TypeScript", "SQLite", "Pandas", "NumPy", "NVIDIA-SMI", "psutil"],
      },
      {
        title: "Production-Scale Smart Meter Make Classification System",
        visual: "classify",
        metric: "~94% · 25M scale",
        points: [
          "Architected and deployed a production-scale meter classification system supporting nearly 200 fine-grained meter-make classes across Tata Power, Telangana DISCOMs and the entire Bihar distribution network.",
          "Developed a PyTorch ResNet-18 classifier, achieving approximately 94% classification accuracy across supported meter-make classes.",
          "Implemented OpenCV-based image-quality checks to identify dark, blurred, glare-affected and low-quality meter images before model inference.",
          "Productionized containerized inference using Docker, AWS ECR and AWS Lambda, delivering automated Top-3 meter-make predictions and supporting workflows at approximately 25 million-consumer scale monthly.",
        ],
        tech: ["Python", "PyTorch", "ResNet-18", "OpenCV", "Docker", "AWS Lambda", "AWS ECR", "AWS S3"],
      },
      {
        title: "AI-Powered Electricity Bill OCR & Insights Engine",
        visual: "ocr",
        metric: "3,000+ bills / mo",
        points: [
          "Engineered an automated electricity-bill extraction pipeline using Google Cloud Vision OCR and deterministic parsing, processing 3,000+ bills monthly across Telangana DISCOMs.",
          "Implemented structured extraction of consumer details, meter numbers, readings, units, bill amounts and tariff information across diverse LT/HT bill formats.",
          "Achieved approximately 94% field-level extraction accuracy across key electricity-bill attributes through OCR and deterministic parsing.",
          "Developed a consumer insights engine for CMD, RMD and PF analysis, consumption patterns, excess-unit detection, yearly loss estimation and potential savings; deployed the pipeline using containerized AWS Lambda.",
        ],
        tech: ["Python", "Google Cloud Vision API", "Docker", "AWS Lambda", "JSON", "Pandas"],
      },
      {
        title: "Unsupervised Meter Image Clustering Engine",
        visual: "cluster",
        metric: "label-free",
        points: [
          "Developed an unsupervised meter image clustering engine using DINOv2 (ViT-S/14) embeddings and FAISS cosine-similarity search to group visually similar meter images without labelled training data.",
          "Implemented adaptive centroid updates and multi-prototype cluster representations to capture visual variations and improve cluster representation.",
          "Engineered shard-based index routing and automated duplicate-cluster merging for scalable similarity search and consistent cluster management.",
          "Deployed a serverless clustering service using AWS Lambda and API Gateway, with MongoDB Atlas for persistent cluster-state management.",
        ],
        tech: ["Python", "PyTorch", "DINOv2", "FAISS", "NumPy", "AWS Lambda", "AWS API Gateway", "MongoDB Atlas"],
      },
    ],
  },
  {
    company: "IIIT Hyderabad × Swecha",
    role: "AI Developer Intern",
    period: "May 2024 — Jun 2024",
    location: "Hyderabad",
    logo: "/logos/swecha_logo.png",
    points: [
      "Took part in the internship programme, including a 5-day workshop at IIIT Hyderabad, gaining hands-on experience in AI/ML, deep learning and generative AI.",
      "Developed AI-driven solutions for cultural preservation and explored Transformer models.",
    ],
  },
];

export type Project = {
  title: string;
  blurb: string;
  tech: string[];
  github: string;
  tag: string;
  featured?: boolean;
  badge?: string;
  /** Model stages drawn as a small diagram on the featured card. */
  pipeline?: { inputs: string[]; fuse: string; out: string };
};

export const projects: Project[] = [
  {
    title: "Brain Tumour Detection & Treatment Recommendation",
    blurb:
      "Hybrid VGG16 + ResNet-50 + EfficientNetB2 model with Grad-CAM explanations for MRI-based tumour detection. Combines image and symptom inputs, adds symptom screening, treatment suggestions and PDF report generation to support clinical decisions.",
    tech: ["TensorFlow", "VGG16", "ResNet-50", "EfficientNetB2", "Grad-CAM", "OpenCV", "Streamlit"],
    github: "https://github.com/ASHRITH-SAMBARAJU/BRAIN-TUMOR-DETECTION",
    tag: "Medical imaging",
    featured: true,
    badge: "Published · IRJAEH 2025",
    pipeline: { inputs: ["VGG16", "ResNet-50", "EfficientNetB2"], fuse: "hybrid fusion", out: "Grad-CAM" },
  },
  {
    title: "Blockchain Academic Credentials",
    blurb:
      "Tamper-proof certificate issuance with role-based dashboards for students, universities and verifiers. Ethereum smart contracts via Ethers.js, with Twilio OTP authentication.",
    tech: ["Solidity", "Ethereum", "Ethers.js", "React", "Tailwind", "Twilio"],
    github: "https://github.com/ASHRITH-SAMBARAJU/BLOCKCHAIN-BASED-ACADEMIC-CREDENTIALS-ISSUANCE",
    tag: "Web3",
  },
  {
    title: "Movie Recommendation System",
    blurb:
      "Content-based and collaborative-filtering recommender trained on MovieLens, generating personalised suggestions with pandas and scikit-learn.",
    tech: ["Python", "scikit-learn", "Pandas", "NumPy", "Seaborn"],
    github: "https://github.com/ASHRITH-SAMBARAJU/MOVIE-RECOMMENDATION-PROJECT",
    tag: "Recommender",
  },
  {
    title: "E-Commerce Platform (MERN)",
    blurb:
      "Full-stack shop with product listings, authentication, inventory management and cart, built on React with REST APIs over MongoDB.",
    tech: ["React", "Node.js", "Express", "MongoDB", "REST"],
    github: "https://github.com/ASHRITH-SAMBARAJU/E-COMMERCE-APPLICATION",
    tag: "Full-stack",
  },
  {
    title: "MernGrove Interior Décor",
    blurb:
      "E-commerce app for home décor: browse, favourite and purchase products through a responsive, polished front end.",
    tech: ["React", "Node.js", "MongoDB", "CSS"],
    github: "https://github.com/ASHRITH-SAMBARAJU/MERNGROVE-INTERIOR-DECOR-APPLICATION",
    tag: "Full-stack",
  },
  {
    title: "Iris Species Classification",
    blurb:
      "Supervised classifier separating Setosa, Versicolor and Virginica from sepal and petal measurements, comparing standard ML algorithms.",
    tech: ["Python", "scikit-learn", "Pandas", "Matplotlib"],
    github: "https://github.com/ASHRITH-SAMBARAJU/IRIS-CLASSIFICATION-PROJECT",
    tag: "Classic ML",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "TypeScript"] },
  { group: "Deep Learning", items: ["PyTorch", "ResNet", "YOLOv5", "DINOv2", "Transformers", "LLMs / Claude API"] },
  { group: "Computer Vision", items: ["OpenCV", "Image classification", "Object detection", "OCR · Google Cloud Vision", "FAISS similarity search"] },
  { group: "ML & Data", items: ["Optuna", "scikit-learn", "NumPy", "Pandas", "Matplotlib", "Unsupervised learning"] },
  { group: "MLOps & Cloud", items: ["AWS Lambda", "ECR", "API Gateway", "S3", "EC2", "Docker", "FastAPI"] },
  { group: "Databases", items: ["MySQL", "MongoDB Atlas", "SQLite"] },
  { group: "Frontend", items: ["React", "HTML", "CSS", "Bootstrap", "Streamlit"] },
  { group: "Tools", items: ["Visual Studio", "Jupyter", "Google Colab"] },
];

export const publication = {
  title: "Automated Brain Tumor Classification Using Hybrid Deep Learning Models",
  role: "Lead Author",
  venue: "International Research Journal of Advanced Engineering Hub (IRJAEH)",
  year: "2025",
  doi: "10.47392/IRJAEH.2025.0318",
  url: "https://irjaeh.com/index.php/journal/article/view/819",
};

export const certificates: { title: string; issuer: string; file: string }[] = [
  { title: "AWS Essentials: A Complete Beginner's Guide", issuer: "Udemy", file: "AWS - UDEMY.pdf" },
  { title: "Natural Language Processing", issuer: "Great Learning", file: "NLP.pdf" },
  { title: "AI Developer Internship", issuer: "IIIT-H × Swecha", file: "IIITH X SWECHA.pdf" },
  { title: "AI Bootcamp", issuer: "IIIT-H × Swecha", file: "SWECHA BOOTCAMP.pdf" },
  { title: "ICSEM Conference", issuer: "Intl. Conference on Advancement in Science, Engineering & Management", file: "ICSEM CONFERENCE.pdf" },
  { title: "MERN Internship", issuer: "EY × Edunet Foundation", file: "NEXTGEN x EY.pdf" },
  { title: "Developer Job Simulation", issuer: "Accenture · Forage", file: "FORAGE ACCENTURE.pdf" },
  { title: "Introduction to Cybersecurity", issuer: "Cisco", file: "CISCO.pdf" },
  { title: "Robo Code Hackathon", issuer: "College hackathon", file: "ROBO CODE HACKATHON.pdf" },
  { title: "ANN Workshop", issuer: "College workshop", file: "ANN WORKSHOP.pdf" },
];

// `#view=Fit` asks the browser's PDF viewer to fit the whole page in the window.
// A fixed zoom can't work: page sizes range from A4 up to ~7× A4 (IIITH X SWECHA.pdf),
// so that one stays zoomed in even at 25%.
export const certificateHref = (file: string) => `/certificates/${encodeURI(file)}#view=Fit`;
