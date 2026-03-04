"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import styles from "./Projects.module.css";

const projects = [
    {
        title: "LedgerMind.io",
        subtitle: "AI Decision Traceability Infrastructure",
        icon: "→",
        date: "Jan 2026",
        featured: true,
        problem: "AI agents make thousands of decisions, but when they fail there's no way to trace why — prompts, embeddings, and outputs vanish after execution.",
        solution: "Built a decision logging and replay engine that persists every AI agent decision with full context: prompts, embeddings, outputs, and policy versions.",
        highlights: [
            "Engineered deterministic traceability enabling post-hoc debugging of model behavior across complex multi-step AI workflows",
            "Developed pgvector-backed semantic retrieval layer over historical decision records with hybrid similarity scoring",
            "Built drift detection and controlled policy evolution tracking across AI workflows, supporting root-cause analysis",
            "Designed real-time dashboard with Next.js for visualizing decision trees and embedding space changes over time",
        ],
        tech: ["Next.js", "FastAPI", "PostgreSQL", "pgvector", "AWS", "OpenAI", "Docker"],
        metrics: [
            { value: "100K+", label: "Decisions tracked" },
            { value: "<50ms", label: "Retrieval latency" },
            { value: "99.9%", label: "Uptime SLA" },
        ],
    },
    {
        title: "LLM Unlearning with Refusal Generation",
        subtitle: "AI Safety & NLI Research",
        icon: "→",
        date: "Aug 2025",
        problem: "LLMs memorize and can reproduce sensitive training data, creating privacy and safety risks that simple filtering can't solve.",
        solution: "Developed a selective unlearning pipeline using LoRA adapters and refusal-based training to make LLMs genuinely forget specific knowledge while retaining general capability.",
        highlights: [
            "Fine-tuned OPT-1.3B (1.3B parameters) using parameter-efficient LoRA adapters to selectively unlearn 2.5K+ QA pairs from the RETURN dataset",
            "Benchmarked 6 unlearning strategies (RGD, NAUF, CDA, etc.), achieving 70.6% forget accuracy and 60.6% retain accuracy",
            "Designed automated evaluation pipeline using DeBERTa-based NLI model, measuring 85% contradiction on forget set and 94% entailment on retain set",
            "Validated unlearning robustness by testing model responses against adversarial prompt variants",
        ],
        tech: ["Python", "PyTorch", "Hugging Face", "OPT-1.3B", "LoRA", "NLI", "DeBERTa"],
        metrics: [
            { value: "70.6%", label: "Forget accuracy" },
            { value: "85%", label: "NLI contradiction" },
            { value: "1.3B", label: "Parameters" },
        ],
    },
    {
        title: "Early Disease Prediction",
        subtitle: "ML-Powered Healthcare Analytics",
        icon: "→",
        date: "April 2025",
        problem: "Chronic diseases are often diagnosed too late for effective intervention, especially among high-risk patients who lack regular screening.",
        solution: "Built an end-to-end ML pipeline that analyzes patient health records to predict early onset of chronic diseases before clinical symptoms appear.",
        highlights: [
            "Applied ensemble of supervised ML algorithms — logistic regression, gradient boosting, and deep neural nets — achieving 82% prediction accuracy",
            "Performed feature engineering on 100K+ medical records including lab results, demographics, and lifestyle factors",
            "Improved recall for high-risk patients by 20% through custom threshold tuning and class-weight optimization",
            "Evaluated models with cross-validation, ROC-AUC, and precision-recall curves, increasing diagnostic accuracy by 15% over baselines",
        ],
        tech: ["Python", "scikit-learn", "TensorFlow", "Pandas", "NumPy", "Matplotlib"],
        metrics: [
            { value: "82%", label: "Prediction accuracy" },
            { value: "100K+", label: "Records analyzed" },
            { value: "+20%", label: "Recall improvement" },
        ],
    },
    {
        title: "MovieGraph",
        subtitle: "RAG-Based Recommendation System",
        icon: "→",
        date: "Jan 2025",
        problem: "Traditional recommendation systems miss contextual relationships between actors, directors, and genres that make recommendations truly relevant.",
        solution: "Combined knowledge graphs with semantic vector search to create recommendations that understand the 'why' behind user preferences.",
        highlights: [
            "Built a RAG pipeline combining Neo4j knowledge graphs with semantic vector search via FAISS for contextual movie recommendations",
            "Encoded user queries using Hugging Face embeddings and retrieved relevant triples through LangChain for contextual reasoning",
            "Improved recommendation precision by 30% by leveraging actor-director-genre relationships in the knowledge graph",
            "Designed natural language interface allowing users to ask complex queries like 'movies similar to Inception but more psychological'",
        ],
        tech: ["Python", "Neo4j", "FAISS", "LangChain", "Hugging Face", "RAG"],
        metrics: [
            { value: "+30%", label: "Precision boost" },
            { value: "50K+", label: "Movie triples" },
            { value: "<1s", label: "Query response" },
        ],
    },
    {
        title: "HotelFinder",
        subtitle: "Full-Stack Restaurant Booking Platform",
        icon: "🏨",
        date: "Dec 2025",
        problem: "Existing booking platforms lack real-time availability awareness and location-based intelligence, leading to poor user experience.",
        solution: "Built a location-aware booking platform with real-time availability, geospatial search, and automated notifications.",
        highlights: [
            "Designed location-aware search and reservation system with real-time availability tracking and geospatial indexing",
            "Built containerized Node.js microservices deployed on AWS ECS with asynchronous email automation (Lambda + S3)",
            "Implemented Google Maps API integration for proximity-based search and interactive map-based hotel discovery",
            "CI/CD pipelines and centralized monitoring via CloudWatch for production-grade reliability",
        ],
        tech: ["React", "Node.js", "MongoDB", "Google Maps API", "Docker", "AWS"],
        metrics: [
            { value: "<100ms", label: "Search latency" },
            { value: "Real-time", label: "Availability" },
            { value: "99.5%", label: "Uptime" },
        ],
    },
    {
        title: "BitTorrent P2P File Sharing",
        subtitle: "Distributed Systems Implementation",
        icon: "📡",
        date: "April 2025",
        problem: "Understanding distributed systems requires building one from scratch — implementing consensus, fault tolerance, and parallelism at the protocol level.",
        solution: "Implemented a complete BitTorrent-style peer-to-peer file distribution protocol with tracker coordination and multithreaded transfers.",
        highlights: [
            "Built decentralized peer-to-peer file distribution protocol using TCP sockets with direct node-to-node chunk transfer",
            "Implemented peer discovery, failure detection, and retry mechanisms for fault tolerance across unreliable networks",
            "Designed tracker service (Flask + SQLite) for metadata coordination, peer indexing, and swarm management",
            "Built multithreaded chunking pipeline that parallelizes transfers, improving throughput by 60%",
        ],
        tech: ["Python", "Flask", "TCP Sockets", "Multithreading", "SQLite"],
        metrics: [
            { value: "+60%", label: "Throughput gain" },
            { value: "P2P", label: "Architecture" },
            { value: "Fault", label: "Tolerant" },
        ],
    },
];

export default function Projects() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [expanded, setExpanded] = useState(null);

    return (
        <section className={styles.section} id="projects" ref={ref}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className={styles.tag}>03 — Projects</span>
                    <h2 className={styles.title}>
                        Things I&apos;ve<br />
                        <span className={styles.gradient}>Engineered</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Each project is a deep dive — from identifying the problem to shipping the solution.
                        Click any project to see the full case study.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    {projects.map((p, idx) => (
                        <ProjectCard
                            key={p.title}
                            project={p}
                            idx={idx}
                            isExpanded={expanded === idx}
                            onToggle={() => setExpanded(expanded === idx ? null : idx)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ProjectCard({ project, idx, isExpanded, onToggle }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-30px" });

    return (
        <motion.div
            ref={ref}
            className={`${styles.card} ${project.featured ? styles.featured : ""} ${isExpanded ? styles.expanded : ""}`}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            layout
            onClick={onToggle}
        >
            <div className={styles.cardGlow} />

            <div className={styles.cardTop}>
                <span className={styles.icon}>{project.icon}</span>
                <span className={styles.date}>{project.date}</span>
            </div>

            <h3 className={styles.cardTitle}>{project.title}</h3>
            <p className={styles.cardSubtitle}>{project.subtitle}</p>

            {/* Metrics row always visible */}
            <div className={styles.metricsRow}>
                {project.metrics.map((m) => (
                    <div key={m.label} className={styles.metric}>
                        <span className={styles.metricValue}>{m.value}</span>
                        <span className={styles.metricLabel}>{m.label}</span>
                    </div>
                ))}
            </div>

            {/* Expanded content */}
            {isExpanded && (
                <motion.div
                    className={styles.expandedContent}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className={styles.problemSolution}>
                        <div className={styles.psBlock}>
                            <h4 className={styles.psLabel}>🔴 The Problem</h4>
                            <p>{project.problem}</p>
                        </div>
                        <div className={styles.psBlock}>
                            <h4 className={styles.psLabel}>🟢 The Solution</h4>
                            <p>{project.solution}</p>
                        </div>
                    </div>

                    <div className={styles.highlightsSection}>
                        <h4 className={styles.highlightsTitle}>Technical Highlights</h4>
                        <ul className={styles.highlightsList}>
                            {project.highlights.map((h, i) => (
                                <li key={i}>{h}</li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            )}

            <div className={styles.cardBottom}>
                <div className={styles.techRow}>
                    {project.tech.map((t) => (
                        <span key={t} className={styles.techPill}>{t}</span>
                    ))}
                </div>
                <span className={styles.expandHint}>
                    {isExpanded ? "Click to collapse ↑" : "Click for case study →"}
                </span>
            </div>
        </motion.div>
    );
}
