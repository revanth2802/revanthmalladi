"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import styles from "./Contact.module.css";

const contactLinks = [
    { icon: "→", label: "Email", value: "revanth.malladi@sjsu.edu", href: "mailto:revanth.malladi@sjsu.edu" },
    { icon: "→", label: "Phone", value: "+1 (669) 340-6479", href: "tel:+16693406479" },
    { icon: "→", label: "LinkedIn", value: "linkedin.com/in/revmal", href: "https://linkedin.com/in/revmal" },
    { icon: "→", label: "GitHub", value: "github.com/revanth2802", href: "https://github.com/revanth2802" },
];

export default function Contact() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => {
            setSent(false);
            e.target.reset();
        }, 3000);
    };

    return (
        <section className={styles.section} id="contact" ref={ref}>
            <div className={styles.container}>
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className={styles.tag}>06 — Contact</span>
                    <h2 className={styles.title}>
                        Let&apos;s Build<br />
                        <span className={styles.gradient}>Something Together</span>
                    </h2>
                    <p className={styles.subtitle}>
                        Whether you have a project idea, a question, or just want to connect — my inbox is always open.
                    </p>
                </motion.div>

                <div className={styles.grid}>
                    <motion.div
                        className={styles.infoCol}
                        initial={{ opacity: 0, x: -30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    >
                        {contactLinks.map((c, i) => (
                            <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={styles.contactCard}>
                                <span className={styles.contactIcon}>{c.icon}</span>
                                <div>
                                    <span className={styles.contactLabel}>{c.label}</span>
                                    <span className={styles.contactValue}>{c.value}</span>
                                </div>
                            </a>
                        ))}
                    </motion.div>

                    <motion.form
                        className={styles.form}
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 30 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className={styles.formGroup}>
                            <input type="text" id="name" placeholder=" " required />
                            <label htmlFor="name">Your Name</label>
                        </div>
                        <div className={styles.formGroup}>
                            <input type="email" id="email" placeholder=" " required />
                            <label htmlFor="email">Your Email</label>
                        </div>
                        <div className={styles.formGroup}>
                            <textarea id="message" rows={5} placeholder=" " required />
                            <label htmlFor="message">Your Message</label>
                        </div>
                        <button type="submit" className={`${styles.submitBtn} ${sent ? styles.sent : ""}`}>
                            {sent ? (
                                <span>Message Sent! ✓</span>
                            ) : (
                                <>
                                    <span>Send Message</span>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                                </>
                            )}
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
