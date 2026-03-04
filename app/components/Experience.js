"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./Experience.module.css";

const experiences = [
    {
        company: "Trava AI",
        badge: "YC W25",
        role: "AI Software Engineering Intern",
        location: "San Francisco, CA",
        date: "May 2025 — Aug 2025",
        summary: "Built production RAG infrastructure for a YC-backed AI startup, delivering semantic search that powers enterprise-grade document intelligence at scale.",
        impact: [
            {
                metric: "40%",
                label: "Retrieval throughput increase",
                detail: "Architected distributed data ingestion pipelines processing 100K+ documents into pgvector-backed PostgreSQL, optimizing batch embedding generation and chunking strategies.",
            },
            {
                metric: "45%",
                label: "Latency reduction",
                detail: "Implemented hybrid scoring with caching layers, query normalization, and reranking to balance cost, speed, and answer quality across concurrent workloads.",
            },
            {
                metric: "85%",
                label: "Contradiction rate on forget set",
                detail: "Built automated evaluation framework for LLM outputs using relevance scoring and prompt variant experimentation to strengthen cross-domain retrieval robustness.",
            },
        ],
        details: [
            "Engineered a production-grade retrieval-augmented generation (RAG) service in FastAPI, integrating dense vector similarity, prompt-tuned retrieval, attribute-based filtering, and reranking pipelines to deliver sub-second query responses at scale.",
            "Developed and deployed end-to-end data pipelines to scrape, clean, chunk, and embed 10K+ documents using OpenAI embeddings; stored vectors in a pgvector-enabled PostgreSQL instance.",
            "Established an automated evaluation framework for LLM outputs using relevance scoring and prompt variant experimentation to mitigate hallucinations and improve cross-domain retrieval robustness.",
        ],
        tech: ["FastAPI", "pgvector", "PostgreSQL", "OpenAI", "Python", "RAG", "Docker"],
        color: "rgba(255,255,255,0.15)",
    },
    {
        company: "RideBuddy Inc.",
        role: "Software Engineer",
        location: "Quezon City, Philippines",
        date: "May 2023 — July 2024",
        summary: "Engineered the backend architecture for a real-time cloud-native carpooling platform, building event-driven microservices that powered ride matching for 15K+ active users.",
        impact: [
            {
                metric: "15K+",
                label: "Active users served",
                detail: "Led backend architecture for real-time carpooling with low-latency ride matching, live location tracking, and trip lifecycle management services.",
            },
            {
                metric: "<200ms",
                label: "Response time",
                detail: "Designed event-driven microservices using FastAPI, Node.js, and Kafka for scheduling, route optimization, fare computation, and driver-passenger matching.",
            },
            {
                metric: "40%",
                label: "Failure rate reduction",
                detail: "Strengthened system reliability through asynchronous messaging, circuit breakers, and retry policies across all critical service paths.",
            },
        ],
        details: [
            "Built a high-throughput geospatial search and matching system leveraging MongoDB geospatial indexing, PostgreSQL query optimization, and Redis caching to process thousands of ride lookups per minute.",
            "Established containerized deployment workflows using Docker and AWS ECS behind Nginx load balancers, implementing CI/CD (GitHub Actions) with blue-green rollouts.",
            "Integrated end-to-end observability via CloudWatch and OpenTelemetry, enabling real-time monitoring and rapid incident response across all microservices.",
        ],
        tech: ["Node.js", "FastAPI", "Kafka", "MongoDB", "Redis", "AWS ECS", "Docker", "PostgreSQL"],
        color: "rgba(255,255,255,0.12)",
    },
    {
        company: "Open Source",
        role: "Contributor — Google Projects",
        date: "Ongoing",
        summary: "Active contributor to Google's open source ecosystem, improving data pipeline tooling, dataset access patterns, and developer experience.",
        impact: [
            {
                metric: "3",
                label: "Google repos contributed to",
                detail: "google/Xee, google/weather-tools, and google/arco-era5 — focused on performance, packaging, and developer experience improvements.",
            },
        ],
        details: [
            "google/Xee: Implemented lazy loading and NumPy tile pre-allocation for faster dataset access, reducing memory overhead for large geospatial datasets.",
            "google/weather-tools: Eliminated packaging log warnings by refining MANIFEST.in, improving clean install experiences.",
            "google/arco-era5: Enhanced notebooks with Colab integration, richer visualizations, and clearer authentication guidance for new contributors.",
        ],
        tech: ["Python", "NumPy", "Google Cloud", "Open Source"],
        color: "rgba(255,255,255,0.10)",
    },
];

export default function Experience() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className={styles.section} id="experience" ref={ref}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className={styles.tag}>02 — Experience</span>
                    <h2 className={styles.title}>
                        Where I&apos;ve Made<br />
                        <span className={styles.gradient}>Real Impact</span>
                    </h2>
                    <p className={styles.subtitle}>
                        From YC-backed AI startups to large-scale cloud platforms — every role has pushed me to build faster,
                        think more deeply, and ship production systems that matter.
                    </p>
                </motion.div>

                <div className={styles.timeline}>
                    <div className={styles.timelineLine} />
                    {experiences.map((exp, idx) => (
                        <ExperienceCard key={exp.company} exp={exp} idx={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function ExperienceCard({ exp, idx }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <motion.div
            ref={ref}
            className={styles.timelineItem}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className={styles.timelineDot} style={{ borderColor: exp.color }}>
                <div className={styles.dotInner} style={{ background: exp.color }} />
            </div>

            <div className={styles.card}>
                <div className={styles.cardAccent} style={{ background: exp.color }} />

                <div className={styles.cardHeader}>
                    <div>
                        <h3 className={styles.company}>
                            {exp.company}
                            {exp.badge && <span className={styles.ycBadge}>{exp.badge}</span>}
                        </h3>
                        <span className={styles.role}>{exp.role}</span>
                    </div>
                    <div className={styles.meta}>
                        {exp.location && <span className={styles.location}>📍 {exp.location}</span>}
                        <span className={styles.date}>{exp.date}</span>
                    </div>
                </div>

                <p className={styles.summary}>{exp.summary}</p>

                {/* Impact metrics */}
                <div className={styles.impactGrid}>
                    {exp.impact.map((imp) => (
                        <div key={imp.label} className={styles.impactCard}>
                            <div className={styles.impactMetric} style={{ color: exp.color }}>{imp.metric}</div>
                            <div className={styles.impactLabel}>{imp.label}</div>
                            <p className={styles.impactDetail}>{imp.detail}</p>
                        </div>
                    ))}
                </div>

                {/* Detail bullets */}
                <div className={styles.detailsSection}>
                    <h4 className={styles.detailsTitle}>Key Contributions</h4>
                    <ul className={styles.details}>
                        {exp.details.map((d, i) => (
                            <li key={i}>{d}</li>
                        ))}
                    </ul>
                </div>

                <div className={styles.techRow}>
                    {exp.tech.map((t) => (
                        <span key={t} className={styles.techTag}>{t}</span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
