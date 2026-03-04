"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./Achievements.module.css";

const items = [
    {
        icon: "I", type: "Publication",
        title: "Best Paper Award — SRMITDECC 2024",
        desc: '"CNN-Based CAPTCHA Recognition using Convolutional Neural Networks" — Published in IEEE Xplore; achieved 80% accuracy improvement with a TensorFlow-based CNN architecture.',
    },
    {
        icon: "II", type: "Certification",
        title: "AWS Certified Solutions Architect — Associate",
        desc: "Demonstrated expertise in designing distributed, highly available systems and deploying scalable architectures on Amazon Web Services.",
    },
    {
        icon: "III", type: "Certification",
        title: "Microsoft SC-900",
        desc: "Security, Compliance, and Identity Fundamentals — foundational knowledge of Microsoft security, compliance, and identity solutions.",
    },
    {
        icon: "IV", type: "Certification",
        title: "Salesforce Certified AI Associate",
        desc: "Certified in AI fundamentals and their practical application within enterprise CRM ecosystems.",
    },
    {
        icon: "V", type: "Leadership",
        title: "Adobe Student Ambassador",
        desc: "Led campus workshops and technical sessions on creative tooling and digital design workflows, advocating design thinking within engineering communities.",
    },
    {
        icon: "VI", type: "Leadership",
        title: "Perplexity AI Campus Partner",
        desc: "Facilitated AI literacy initiatives and community discussions on responsible AI adoption, bridging the gap between cutting-edge AI and student accessibility.",
    },
];

export default function Achievements() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className={styles.section} id="achievements" ref={ref}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className={styles.tag}>05 — Achievements</span>
                    <h2 className={styles.title}>
                        Recognition &<br />
                        <span className={styles.gradient}>Certifications</span>
                    </h2>
                </motion.div>

                <div className={styles.grid}>
                    {items.map((item, idx) => (
                        <motion.div
                            key={item.title}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <div className={styles.accentBar} />
                            <span className={styles.icon}>{item.icon}</span>
                            <span className={styles.type}>{item.type}</span>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDesc}>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
