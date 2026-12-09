import { motion } from "framer-motion";

type Project = {
  title: string;
  points: string[];
  tech: string[];
};

type Experience = {
  company: string;
  role: string;
  duration: string;
  logo?: string;
  projects?: Project[];
  contributions?: string[];
};

const experiences: Experience[] = [
  {
    company: "Bharat Smart Services (Coral Innovations Pvt Ltd)",
    role: "AI / ML Engineer",
    duration: "September 2025 - Present",
    logo: "/logos/bss_logo.png",
    projects: [
      {
        title: "AI-Assisted MLOps Pipeline for Computer Vision Systems",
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
    company: "International Institute of Information Technology (IIIT-H) X Swecha",
    role: "AI Developer Intern",
    duration: "May 2024 - June 2024",
    logo: "/logos/swecha_logo.png",
    contributions: [
      "Participated in a 5-day workshop at IIIT-Hyderabad as part of the internship program",
      "Developed AI-driven solutions for cultural preservation",
      "Explored deep learning and generative AI with transformer models",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-28 bg-gradient-to-br from-black via-gray-900 to-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold">Experience</h2>
          <div className="h-1 w-28 bg-white mx-auto mt-4 rounded-full" />
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                {exp.logo && (
                  <img
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    className="w-14 h-14 object-contain rounded-lg mr-4"
                  />
                )}
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                  <p className="text-lg text-gray-300 italic">{exp.role}</p>
                </div>
              </div>

              <div className="text-gray-400 text-sm mb-4">
                <p>{exp.duration}</p>
              </div>

              {exp.projects && (
                <div className="space-y-8">
                  {exp.projects.map((project, i) => (
                    <div key={i} className="border-l-2 border-white/20 pl-5">
                      <h4 className="text-xl font-semibold text-white mb-3">{project.title}</h4>
                      <ul className="list-disc pl-5 space-y-2 text-gray-300">
                        {project.points.map((point, j) => (
                          <li key={j}>{point}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10 text-gray-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {exp.contributions && (
                <ul className="list-disc pl-5 space-y-3 text-gray-300">
                  {exp.contributions.map((contribution, i) => (
                    <li key={i}>{contribution}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
