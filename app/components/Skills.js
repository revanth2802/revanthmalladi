"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./Skills.module.css";

const categories = [
    {
        icon: "01", title: "Languages",
        items: ["Python", "Java", "C/C++", "Go", "JavaScript", "TypeScript", "SQL"],
    },
    {
        icon: "02", title: "AI / ML",
        items: ["PyTorch", "Hugging Face", "Transformers", "LoRA", "RAG Pipelines", "LLM Fine-tuning", "FAISS", "LangChain", "scikit-learn", "TensorFlow", "OpenAI APIs", "pgvector"],
    },
    {
        icon: "03", title: "Backend & APIs",
        items: ["FastAPI", "Flask", "Django", "Node.js", "Express.js", "Spring Boot", "REST", "gRPC", "Microservices"],
    },
    {
        icon: "04", title: "Databases",
        items: ["PostgreSQL", "MongoDB", "Redis", "Neo4j", "SQLite", "pgvector"],
    },
    {
        icon: "05", title: "Cloud & DevOps",
        items: ["AWS (ECS, Lambda, S3)", "Docker", "Kubernetes", "Kafka", "Jenkins", "CI/CD", "CloudWatch", "Nginx", "OpenTelemetry"],
    },
    {
        icon: "06", title: "Core Concepts",
        items: ["Machine Learning", "Distributed Systems", "Data Structures", "Algorithms", "System Design", "Computer Networks"],
    },
];

export default function Skills() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className={styles.section} id="skills" ref={ref}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className={styles.tag}>04 — Skills</span>
                    <h2 className={styles.title}>
                        Technical<br />
                        <span className={styles.gradient}>Arsenal</span>
                    </h2>
                </motion.div>

                <div className={styles.grid}>
                    {categories.map((cat, idx) => (
                        <SkillCategory key={cat.title} cat={cat} idx={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function SkillCategory({ cat, idx }) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-30px" });

    return (
        <motion.div
            ref={ref}
            className={styles.card}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className={styles.cardHead}>
                <span className={styles.catIcon}>{cat.icon}</span>
                <h3>{cat.title}</h3>
            </div>
            <div className={styles.pills}>
                {cat.items.map((item, i) => (
                    <motion.span
                        key={item}
                        className={styles.pill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: idx * 0.05 + i * 0.03, duration: 0.3 }}
                    >
                        {item}
                    </motion.span>
                ))}
            </div>
        </motion.div>
    );
}
