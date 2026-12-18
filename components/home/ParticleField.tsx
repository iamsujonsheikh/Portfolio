"use client";

import { useEffect, useRef } from "react";

// Hero background: a slow-drifting particle network. Nearby points link up,
// and points near the pointer are pulled into the emerald highlight.
// One static frame for reduced motion; pauses when off screen.
const ParticleField = ({ className }: { className?: string }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        let width = 0;
        let height = 0;
        let frame = 0;
        let visible = true;
        const pointer = { x: -9999, y: -9999 };
        type P = { x: number; y: number; vx: number; vy: number; r: number };
        let points: P[] = [];

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = Math.round(Math.min(110, (width * height) / 14000));
            points = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.25,
                r: Math.random() * 1.4 + 0.4,
            }));
        };

        const LINK = 130;
        const draw = () => {
            ctx.clearRect(0, 0, width, height);
            for (const p of points) {
                if (!reduced) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < 0 || p.x > width) p.vx *= -1;
                    if (p.y < 0 || p.y > height) p.vy *= -1;
                }
            }
            for (let i = 0; i < points.length; i++) {
                const a = points[i];
                const near = Math.hypot(a.x - pointer.x, a.y - pointer.y) < 180;
                for (let j = i + 1; j < points.length; j++) {
                    const b = points[j];
                    const d = Math.hypot(a.x - b.x, a.y - b.y);
                    if (d > LINK) continue;
                    const alpha = (1 - d / LINK) * (near ? 0.55 : 0.14);
                    ctx.strokeStyle = near ? `rgba(52,211,153,${alpha})` : `rgba(148,163,184,${alpha})`;
                    ctx.lineWidth = near ? 0.9 : 0.6;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
                ctx.fillStyle = near ? "rgba(110,231,183,0.95)" : "rgba(203,213,225,0.45)";
                ctx.beginPath();
                ctx.arc(a.x, a.y, near ? a.r + 0.6 : a.r, 0, Math.PI * 2);
                ctx.fill();
            }
        };

        const loop = () => {
            if (visible) draw();
            frame = requestAnimationFrame(loop);
        };

        const onMove = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            pointer.x = event.clientX - rect.left;
            pointer.y = event.clientY - rect.top;
            if (reduced) draw();
        };
        const onLeave = () => {
            pointer.x = pointer.y = -9999;
        };

        // Resizing clears the canvas, so redraw at once (with reduced motion
        // there is no animation loop to repaint it).
        const onResize = () => {
            resize();
            draw();
        };

        onResize();
        if (!reduced) frame = requestAnimationFrame(loop);

        const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
        observer.observe(canvas);
        const host = canvas.parentElement?.parentElement ?? canvas;
        window.addEventListener("resize", onResize);
        host.addEventListener("pointermove", onMove);
        host.addEventListener("pointerleave", onLeave);
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener("resize", onResize);
            host.removeEventListener("pointermove", onMove);
            host.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
};

export default ParticleField;
