"use client";
import { useEffect, useRef } from "react";

export default function ParticleCanvas() {
    const canvasRef = useRef(null);
    const mouseRef = useRef({ x: null, y: null });

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let particles = [];
        let animId;
        let time = 0;

        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resize();
        window.addEventListener("resize", resize);

        // White only — no colored particles
        const colors = [
            { r: 255, g: 255, b: 255 },
        ];

        class Particle {
            constructor() {
                this.reset();
            }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.3;
                this.speedX = (Math.random() - 0.5) * 0.15;
                this.speedY = (Math.random() - 0.5) * 0.15;
                this.baseOpacity = Math.random() * 0.2 + 0.03;
                this.opacity = this.baseOpacity;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.phase = Math.random() * Math.PI * 2;
                this.pulseSpeed = 0.01 + Math.random() * 0.02;
            }
            update(t) {
                this.x += this.speedX + Math.sin(t * 0.001 + this.phase) * 0.05;
                this.y += this.speedY + Math.cos(t * 0.001 + this.phase) * 0.05;
                this.opacity = this.baseOpacity + Math.sin(t * this.pulseSpeed + this.phase) * 0.03;

                const m = mouseRef.current;
                if (m.x !== null) {
                    const dx = m.x - this.x;
                    const dy = m.y - this.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 200) {
                        const force = (200 - dist) / 200;
                        this.x -= (dx / dist) * force * 0.6;
                        this.y -= (dy / dist) * force * 0.6;
                        this.opacity = Math.min(this.opacity + force * 0.15, 0.5);
                    }
                }
                if (this.x < -10 || this.x > canvas.width + 10 || this.y < -10 || this.y > canvas.height + 10) {
                    this.reset();
                }
            }
            draw() {
                const { r, g, b } = this.color;
                // Soft glow around each particle
                const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
                gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${this.opacity})`);
                gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${this.opacity * 0.3})`);
                gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 3, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();

                // Bright center dot
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${this.opacity * 2})`;
                ctx.fill();
            }
        }

        const count = Math.min(90, Math.floor((canvas.width * canvas.height) / 14000));
        for (let i = 0; i < count; i++) particles.push(new Particle());

        function connect() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        const op = (1 - dist / 150) * 0.04;
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(255, 255, 255, ${op})`;
                        ctx.lineWidth = 0.4;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            time++;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => { p.update(time); p.draw(); });
            connect();
            animId = requestAnimationFrame(animate);
        }
        animate();

        const handleMouse = (e) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };
        const handleLeave = () => {
            mouseRef.current = { x: null, y: null };
        };
        window.addEventListener("mousemove", handleMouse);
        window.addEventListener("mouseleave", handleLeave);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", handleMouse);
            window.removeEventListener("mouseleave", handleLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: "fixed",
                top: 0, left: 0,
                width: "100%", height: "100%",
                zIndex: 0,
                pointerEvents: "none",
            }}
        />
    );
}
