import { useRef, useEffect } from "react";

const ElectricBorder = ({
    children,
    borderRadius = 20,
    speed = 2,
    color = "#3b82f6",
    chaos = 0.3,
    thickness = 2,
}) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const animFrameRef = useRef(null);
    const timeRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext("2d");

        const resize = () => {
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;
        };

        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(container);

        const getPerimeter = (w, h, r) => {
            // Approximate perimeter of rounded rectangle
            const straight = 2 * (w - 2 * r) + 2 * (h - 2 * r);
            const corners = 2 * Math.PI * r;
            return straight + corners;
        };

        // Returns a point on the rounded-rect perimeter at fraction t [0,1]
        const perimPoint = (t, w, h, r) => {
            const perimeter = getPerimeter(w, h, r);
            let dist = t * perimeter;

            // Segment lengths
            const top = w - 2 * r;
            const right = h - 2 * r;
            const bottom = w - 2 * r;
            const left = h - 2 * r;
            const corner = (Math.PI / 2) * r;

            const segments = [
                { len: top, fn: (d) => ({ x: r + d, y: 0 }) },
                { len: corner, fn: (d) => { const a = -Math.PI / 2 + d / r; return { x: w - r + Math.cos(a) * r, y: r + Math.sin(a) * r }; } },
                { len: right, fn: (d) => ({ x: w, y: r + d }) },
                { len: corner, fn: (d) => { const a = d / r; return { x: w - r + Math.cos(a) * r, y: h - r + Math.sin(a) * r }; } },
                { len: bottom, fn: (d) => ({ x: w - r - d, y: h }) },
                { len: corner, fn: (d) => { const a = Math.PI / 2 + d / r; return { x: r + Math.cos(a) * r, y: h - r + Math.sin(a) * r }; } },
                { len: left, fn: (d) => ({ x: 0, y: h - r - d }) },
                { len: corner, fn: (d) => { const a = Math.PI + d / r; return { x: r + Math.cos(a) * r, y: r + Math.sin(a) * r }; } },
            ];

            for (const seg of segments) {
                if (dist <= seg.len) return seg.fn(dist);
                dist -= seg.len;
            }
            return { x: r, y: 0 };
        };

        const NUM_POINTS = 80;

        const drawArc = (t0, t1, w, h, r) => {
            ctx.beginPath();
            for (let i = 0; i <= NUM_POINTS; i++) {
                const t = t0 + (t1 - t0) * (i / NUM_POINTS);
                const jitter = (Math.random() - 0.5) * chaos * 18;
                const base = perimPoint(((t % 1) + 1) % 1, w, h, r);
                // Jitter perpendicular to border (approximate: just offset x/y)
                const px = base.x + (Math.random() - 0.5) * jitter;
                const py = base.y + (Math.random() - 0.5) * jitter;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
        };

        const animate = () => {
            timeRef.current += speed * 0.003;
            const w = canvas.width;
            const h = canvas.height;
            const r = Math.min(borderRadius, w / 2, h / 2);

            ctx.clearRect(0, 0, w, h);

            // Draw multiple electric arcs at different phases
            const arcs = [
                { t0: timeRef.current % 1, len: 0.18, alpha: 0.9, blur: 12 },
                { t0: (timeRef.current + 0.33) % 1, len: 0.14, alpha: 0.6, blur: 8 },
                { t0: (timeRef.current + 0.66) % 1, len: 0.1, alpha: 0.4, blur: 6 },
            ];

            for (const arc of arcs) {
                const t1 = arc.t0 + arc.len;
                ctx.save();
                ctx.shadowColor = color;
                ctx.shadowBlur = arc.blur;
                ctx.strokeStyle = color;
                ctx.globalAlpha = arc.alpha;
                ctx.lineWidth = thickness;
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
                drawArc(arc.t0, t1, w, h, r);
                ctx.stroke();

                // Bright core
                ctx.shadowBlur = arc.blur * 2;
                ctx.globalAlpha = arc.alpha * 0.5;
                ctx.lineWidth = thickness * 0.5;
                drawArc(arc.t0, t1, w, h, r);
                ctx.stroke();
                ctx.restore();
            }

            // Faint full border
            ctx.save();
            ctx.strokeStyle = color;
            ctx.globalAlpha = 0.15;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(1, 1, w - 2, h - 2, r);
            ctx.stroke();
            ctx.restore();

            animFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animFrameRef.current);
            ro.disconnect();
        };
    }, [borderRadius, speed, color, chaos, thickness]);

    return (
        <div
            ref={containerRef}
            style={{ position: "relative", borderRadius, overflow: "hidden" }}
        >
            {children}
            <canvas
                ref={canvasRef}
                style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                    borderRadius,
                }}
            />
        </div>
    );
};

export default ElectricBorder;
