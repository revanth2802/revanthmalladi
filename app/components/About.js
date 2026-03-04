"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import styles from "./About.module.css";

export default function About() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [terminalText, setTerminalText] = useState("");
    const terminalRef = useRef(null);
    const terminalInView = useInView(terminalRef, { once: true, margin: "-50px" });

    const fullTerminal = `{
  "name": "Revanth Malladi",
  "role": "Software Engineer",
  "location": "San Jose, CA",
  "education": {
    "masters": "SJSU — M.S. Software Eng. (3.8 GPA)",
    "bachelors": "VIT — B.S. Computer Science (3.71 GPA)"
  },
  "specializations": [
    "RAG & Semantic Search Systems",
    "Distributed Microservices",
    "LLM Fine-tuning & Evaluation",
    "Cloud-Native Architecture"
  ],
  "philosophy": "Build systems that think.",
  "currently": "Shipping AI infra at scale"
}`;

    useEffect(() => {
        if (!terminalInView) return;
        let i = 0;
        const interval = setInterval(() => {
            if (i < fullTerminal.length) {
                setTerminalText(fullTerminal.slice(0, i + 1));
                i++;
            } else {
                clearInterval(interval);
            }
        }, 12);
        return () => clearInterval(interval);
    }, [terminalInView]);

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
    };

    return (
        <section className={styles.section} id="about" ref={ref}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial="hidden" animate={inView ? "visible" : "hidden"} variants={fadeUp}
                >
                    <span className={styles.tag}>01 — About Me</span>
                    <h2 className={styles.title}>
                        Engineering the Future of<br />
                        <span className={styles.gradient}>Intelligent Software</span>
                    </h2>
                </motion.div>

                <div className={styles.grid}>
                    <motion.div
                        className={styles.textCol}
                        initial="hidden" animate={inView ? "visible" : "hidden"}
                        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
                    >
                        <motion.p variants={fadeUp} className={styles.intro}>
                            I&apos;m a <strong>Software Engineer</strong> driven by the challenge of making machines understand context.
                            I specialize in building <strong>production-grade AI systems</strong> — from retrieval-augmented generation
                            pipelines that serve sub-second responses, to distributed backends handling thousands of concurrent users.
                        </motion.p>

                        <motion.p variants={fadeUp}>
                            At <strong className={styles.ycText}>Trava AI (YC W25)</strong>, I engineered a complete RAG semantic
                            search engine processing 100K+ documents with 45% lower latency. At <strong>RideBuddy Inc.</strong>, I
                            architected real-time microservices for a 15K+ user carpooling platform, maintaining sub-200ms response times
                            across ride matching, fare computation, and geospatial search.
                        </motion.p>

                        <motion.p variants={fadeUp}>
                            I bring deep expertise across the entire AI-to-production pipeline: <strong>PyTorch</strong> and <strong>Hugging
                                Face</strong> for model training, <strong>FastAPI</strong> and <strong>Node.js</strong> for backend services,
                            <strong> pgvector</strong> and <strong>FAISS</strong> for vector search, all deployed on <strong>AWS</strong>
                            with Docker, Kubernetes, and CI/CD automation.
                        </motion.p>

                        <motion.div variants={fadeUp} className={styles.highlights}>
                            {[
                                { icon: "/", title: "M.S. Software Engineering", sub: "San Jose State University · GPA 3.8/4.0" },
                                { icon: "//", title: "Best Paper Award — IEEE Xplore", sub: "SRMITDECC 2024 · CNN-Based CAPTCHA Recognition" },
                                { icon: "///", title: "AWS Solutions Architect", sub: "Associate Certification · Cloud Architecture" },
                                { icon: "////", title: "Open Source Contributor", sub: "google/Xee · google/weather-tools · google/arco-era5" },
                            ].map((h) => (
                                <div key={h.title} className={styles.highlightCard}>
                                    <span className={styles.highlightIcon}>{h.icon}</span>
                                    <div>
                                        <strong>{h.title}</strong>
                                        <span>{h.sub}</span>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className={styles.terminalCol}
                        initial={{ opacity: 0, x: 40 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        ref={terminalRef}
                    >
                        <div className={styles.terminal}>
                            <div className={styles.terminalBar}>
                                <div className={styles.dots}>
                                    <span className={styles.dotRed} />
                                    <span className={styles.dotYellow} />
                                    <span className={styles.dotGreen} />
                                </div>
                                <span className={styles.terminalTitle}>revanth@portfolio ~ %</span>
                            </div>
                            <div className={styles.terminalBody}>
                                <div className={styles.terminalLine}>
                                    <span className={styles.prompt}>$</span>
                                    <span className={styles.cmd}>cat about.json</span>
                                </div>
                                <pre className={styles.output}>{terminalText}<span className={styles.termCursor}>█</span></pre>
                            </div>
                        </div>

                        {/* Floating tech orbs around terminal */}
                        <div className={`${styles.floatingOrb} ${styles.orb1}`}>*</div>
                        <div className={`${styles.floatingOrb} ${styles.orb2}`}>*</div>
                        <div className={`${styles.floatingOrb} ${styles.orb3}`}>*</div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
