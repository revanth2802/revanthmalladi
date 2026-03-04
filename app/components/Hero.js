"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";

const roles = [
    "intelligent systems",
    "RAG pipelines",
    "distributed architectures",
    "ML-powered applications",
    "scalable cloud backends",
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const current = roles[roleIndex];
        const speed = isDeleting ? 35 : 70;

        if (!isDeleting && text === current) {
            timeoutRef.current = setTimeout(() => setIsDeleting(true), 2200);
            return;
        }
        if (isDeleting && text === "") {
            setIsDeleting(false);
            setRoleIndex((i) => (i + 1) % roles.length);
            timeoutRef.current = setTimeout(() => { }, 300);
            return;
        }
        timeoutRef.current = setTimeout(() => {
            setText(isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
        }, speed);
        return () => clearTimeout(timeoutRef.current);
    }, [text, isDeleting, roleIndex]);

    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.12 } },
    };
    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
    };

    return (
        <section className={styles.hero} id="hero">
            <div className={styles.gridBg} />
            <div className={styles.orbA} />
            <div className={styles.orbB} />
            <div className={styles.orbC} />

            <motion.div
                className={styles.content}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1 variants={itemVariants} className={styles.title}>
                    <span className={styles.greeting}>Hi, I&apos;m</span>
                    <span className={styles.name}>Revanth Malladi</span>
                </motion.h1>

                <motion.div variants={itemVariants} className={styles.roleRow}>
                    <span className={styles.rolePrefix}>I build&nbsp;</span>
                    <span className={styles.roleText}>{text}</span>
                    <span className={styles.cursor}>|</span>
                </motion.div>

                <motion.p variants={itemVariants} className={styles.description}>
                    Software Engineer specializing in <strong>AI/ML</strong>, <strong>RAG architectures</strong>,
                    and <strong>distributed systems</strong>. Currently pursuing M.S. in Software Engineering
                    at San Jose State University. Previously building a{" "}
                    <strong>Tariff HTS Classification Copilot</strong> at{" "}
                    <span className={styles.ycHighlight}>Trava AI (YC W25)</span>.
                </motion.p>

                <motion.div variants={itemVariants} className={styles.actions}>
                    <a href="#projects" className={styles.btnPrimary}>
                        Explore My Work
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
                    </a>
                    <a href="#contact" className={styles.btnGlass}>Get in Touch</a>
                    <a href="https://linkedin.com/in/revmal" target="_blank" rel="noopener" className={styles.btnIcon} aria-label="LinkedIn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    </a>
                </motion.div>

                <motion.div variants={itemVariants} className={styles.stats}>
                    {[
                        { num: "3+", label: "Years Exp" },
                        { num: "8+", label: "Projects" },
                        { num: "15K+", label: "Users Served" },
                        { num: "3", label: "Certifications" },
                    ].map((s) => (
                        <div key={s.label} className={styles.stat}>
                            <span className={styles.statNum}>{s.num}</span>
                            <span className={styles.statLabel}>{s.label}</span>
                        </div>
                    ))}
                </motion.div>
            </motion.div>

            <motion.div
                className={styles.scrollHint}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <div className={styles.scrollMouse}>
                    <div className={styles.scrollDot} />
                </div>
                <span>Scroll to explore</span>
            </motion.div>
        </section>
    );
}
