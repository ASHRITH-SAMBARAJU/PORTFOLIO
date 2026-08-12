import { motion } from "framer-motion";

const experiences = [
  {
    company: "Bharat Smart Services",
    role: "AI & ML Engineer",
    duration: "September 2025 - Present",
    logo: "/logos/bss_logo.png",
    contributions: [
      "Built and deployed a production-scale smart meter manufacturer classification system using a PyTorch ResNet-18 model to classify meter images across nearly 150 classes with 94% classification accuracy, processing close to 8 million images monthly across Tata Power and Telangana DISCOM operations. Implemented an OpenCV-based image-quality validation pipeline to identify dark, blurred, glare-affected, and other low-quality images before inference. Integrated confidence-based prediction handling and Top-3 predictions to improve prediction reliability and flag uncertain inputs as unknown. Containerized and productionized the inference pipeline using Docker, AWS ECR, and AWS Lambda.",
      "Built a production-scale unsupervised image clustering engine for grouping visually similar smart meter images without requiring labeled training data. Generated semantic image embeddings using DINOv2 (ViT-S/14) and performed efficient cosine-similarity search using FAISS for cluster assignment. Implemented adaptive centroid updates, multi-prototype cluster representations, shard-based index routing, and automated duplicate-cluster merging to support scalable and continuously evolving image collections. Deployed the system as a serverless AWS Lambda + API Gateway service with MongoDB Atlas for persistent cluster-state management.",
      "Engineered a production-grade OCR pipeline for automated electricity bill extraction using Google Cloud Vision, deterministic parsing, and containerized AWS Lambda, supporting all DISCOMs and multiple bill formats across Telangana with 91% extraction accuracy. Built an insights engine for tariff classification, electricity consumption analysis, yearly loss estimation, and consumer savings forecasting.",
      "Built Transformer Sentinel, an AI-based predictive maintenance system for power transformers (Hack-AP, PS-3), designed for Andhra Pradesh DISCOM scenarios, achieving 86% prediction accuracy with XGBoost, supported by a custom THI engine, SHAP explainability, and FastAPI-Streamlit delivery.",
      "Developed an AI-driven electricity theft detection system using 5-second smart-meter data, combining hybrid anomaly modelling and spike/dip event analytics, achieving 83% detection accuracy. Built a full end-to-end pipeline with Isolation Forest, LSTM Autoencoder, rule-based cue extraction, and an interactive Streamlit dashboard for real-time monitoring, alerts, and forensic analysis.",
      "Implemented a Streamlit-based data management dashboard with MongoDB GridFS for storing meter records, image handling, and automated PDF report generation.",
    ],
  },
  {
    company: "NextGen Edunet Foundation X EY",
    role: "MERN Stack Intern",
    duration: "March 2025 - April 2025",
    logo: "/logos/ey_logo.png",
    contributions: [
      "Built a dynamic e-commerce web application using the MERN stack",
      "Implemented user authentication and efficient product management",
      "Focused on delivering a seamless and responsive user experience",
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

              <ul className="list-disc pl-5 space-y-3 text-gray-300">
                {exp.contributions.map((contribution, i) => (
                  <li key={i}>{contribution}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
