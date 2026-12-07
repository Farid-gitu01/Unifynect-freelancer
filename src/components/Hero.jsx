import { useEffect, useRef } from 'react';

function Hero({ onOpenProjectModal }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;
    let isDisposed = false;

    function resize() {
      const rect = stage.getBoundingClientRect();
      width = rect.width - 40;
      height = rect.height - 40;
      if (width <= 0 || height <= 0) return;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    // Build Subdivided Geodesic Polyhedron Vertices
    const t = (1 + Math.sqrt(5)) / 2;
    const baseIco = [
      [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
      [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
      [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return { x: x / len, y: y / len, z: z / len };
    });

    // Subdivide faces slightly to create a richer 30-node architectural lattice
    const vertices = [...baseIco];
    const primaryEdges = [];
    for (let i = 0; i < baseIco.length; i++) {
      for (let j = i + 1; j < baseIco.length; j++) {
        const dist = Math.hypot(
          baseIco[i].x - baseIco[j].x,
          baseIco[i].y - baseIco[j].y,
          baseIco[i].z - baseIco[j].z
        );
        if (dist < 1.15) {
          primaryEdges.push([i, j]);
          // Add midpoint projected onto outer shell for geodesic complexity
          const mx = (baseIco[i].x + baseIco[j].x) * 0.5;
          const my = (baseIco[i].y + baseIco[j].y) * 0.5;
          const mz = (baseIco[i].z + baseIco[j].z) * 0.5;
          const mLen = Math.hypot(mx, my, mz);
          const newIdx = vertices.length;
          vertices.push({ x: (mx / mLen) * 0.94, y: (my / mLen) * 0.94, z: (mz / mLen) * 0.94 });
          primaryEdges.push([i, newIdx], [j, newIdx]);
        }
      }
    }

    // Inner Core Lattice (12 inner nodes)
    const innerCore = baseIco.map((v) => ({
      x: v.x * 0.46,
      y: v.y * 0.46,
      z: v.z * 0.46,
    }));
    const innerEdges = [];
    for (let i = 0; i < innerCore.length; i++) {
      for (let j = i + 1; j < innerCore.length; j++) {
        const d = Math.hypot(
          innerCore[i].x - innerCore[j].x,
          innerCore[i].y - innerCore[j].y,
          innerCore[i].z - innerCore[j].z
        );
        if (d < 0.55) innerEdges.push([i, j]);
      }
    }

    // Animated Data-Packet Light Pulses Traveling Along Connections
    const packets = Array.from({ length: 14 }, (_, idx) => ({
      edgeIdx: (idx * 5) % primaryEdges.length,
      progress: (idx * 0.17) % 1,
      speed: 0.008 + (idx % 4) * 0.0025,
    }));

    // Delicate Orbital Rings
    const orbitalSegments = 64;
    const ringA = [];
    const ringB = [];
    for (let i = 0; i < orbitalSegments; i++) {
      const a = (i / orbitalSegments) * Math.PI * 2;
      ringA.push({ x: Math.cos(a) * 1.26, y: Math.sin(a) * 0.25, z: Math.sin(a) * 1.26 });
      ringB.push({ x: Math.cos(a) * 1.18, y: Math.sin(a) * 1.18, z: Math.sin(a) * 0.35 });
    }

    // Interactive Rotation & Mouse Parallax State
    let rotX = 0.28;
    let rotY = 0.45;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handleMouseMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetMouseY = nx * 0.55;
      targetMouseX = -ny * 0.55;
    };

    const handleMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    stage.addEventListener('mousemove', handleMouseMove);
    stage.addEventListener('mouseleave', handleMouseLeave);

    function rotatePoint(p, ax, ay) {
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y1 = p.y * cosX - p.z * sinX;
      const z1 = p.y * sinX + p.z * cosX;

      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x2 = p.x * cosY + z1 * sinY;
      const z2 = -p.x * sinY + z1 * cosY;

      return { x: x2, y: y1, z: z2 };
    }

    function projectPoint(p, scaleRadius, cx, cy) {
      const fov = 3.5;
      const perspective = fov / (fov + p.z);
      return {
        x: cx + p.x * scaleRadius * perspective,
        y: cy + p.y * scaleRadius * perspective,
        z: p.z,
        scale: perspective,
      };
    }

    function render() {
      if (isDisposed) return;

      ctx.clearRect(0, 0, width, height);

      rotY += 0.0042;
      rotX += 0.0014;
      currentMouseX += (targetMouseX - currentMouseX) * 0.07;
      currentMouseY += (targetMouseY - currentMouseY) * 0.07;

      const ax = rotX + currentMouseX;
      const ay = rotY + currentMouseY;
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.31;

      const projOuter = vertices.map((v) => projectPoint(rotatePoint(v, ax, ay), radius, cx, cy));
      const projInner = innerCore.map((v) => projectPoint(rotatePoint(v, -ax * 0.9, ay * 1.15), radius, cx, cy));

      // 1. Draw Delicate Orbital Rings
      [ringA, ringB].forEach((ring, rIdx) => {
        ctx.beginPath();
        ring.forEach((pt, idx) => {
          const p = projectPoint(
            rotatePoint(pt, ax * (rIdx === 0 ? 0.6 : -0.5), ay * (rIdx === 0 ? 0.85 : -0.7)),
            radius,
            cx,
            cy
          );
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        ctx.strokeStyle = rIdx === 0 ? 'rgba(163, 255, 18, 0.20)' : 'rgba(114, 217, 42, 0.12)';
        ctx.lineWidth = 1;
        ctx.setLineDash(rIdx === 0 ? [3, 6] : [1, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // 2. Draw Inner Core Edges
      innerEdges.forEach(([i, j]) => {
        const a = projInner[i];
        const b = projInner[j];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(114, 217, 42, 0.22)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });

      // 3. Radial Connectors (Inner Core to Outer Shell)
      for (let i = 0; i < projInner.length; i++) {
        const a = projInner[i];
        const b = projOuter[i];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // 4. Outer Geodesic Edges (#72D92A Secondary Green Structural Lines)
      primaryEdges.forEach(([i, j]) => {
        const a = projOuter[i];
        const b = projOuter[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.10, Math.min(0.65, 0.38 - avgZ * 0.28));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(114, 217, 42, ${alpha.toFixed(3)})`;
        ctx.lineWidth = avgZ < 0 ? 1.35 : 0.85;
        ctx.stroke();
      });

      // 5. Animated Data-Packet Light Pulses Traveling Along Connections
      packets.forEach((pkt) => {
        pkt.progress += pkt.speed;
        if (pkt.progress >= 1) {
          pkt.progress = 0;
          pkt.edgeIdx = (pkt.edgeIdx + 7) % primaryEdges.length;
        }
        const [i, j] = primaryEdges[pkt.edgeIdx];
        const a = projOuter[i];
        const b = projOuter[j];
        const px = a.x + (b.x - a.x) * pkt.progress;
        const py = a.y + (b.y - a.y) * pkt.progress;
        const pz = a.z + (b.z - a.z) * pkt.progress;

        if (pz < 0.3) {
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = '#A3FF12';
          ctx.fill();
        }
      });

      // 6. Render Depth-Sorted Glowing #A3FF12 Connection Nodes
      const sorted = projOuter
        .map((node, idx) => ({ ...node, idx }))
        .sort((a, b) => b.z - a.z);

      sorted.forEach((node) => {
        const isPrimary = node.idx < 12;
        const isFront = node.z < 0.1;
        const baseSize = isPrimary ? (isFront ? 3.8 : 2.3) : (isFront ? 2.4 : 1.5);
        const r = baseSize * node.scale;

        if (isPrimary && isFront) {
          const halo = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 3.2);
          halo.addColorStop(0, 'rgba(163, 255, 18, 0.55)');
          halo.addColorStop(1, 'rgba(163, 255, 18, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(node.x, node.y, r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isFront ? '#A3FF12' : 'rgba(114, 217, 42, 0.45)';
        ctx.fill();

        if (isPrimary && isFront) {
          ctx.beginPath();
          ctx.arc(node.x, node.y, r * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      stage.removeEventListener('mousemove', handleMouseMove);
      stage.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-[calc(100vh-5rem)] flex items-center bg-[#080B0A] overflow-hidden py-16 lg:py-20">
      {/* Faint Architectural Line Grid */}
      <div className="pointer-events-none absolute inset-0 arch-grid arch-grid-masked" />

      {/* Restrained Atmospheric Dark-Green Radial Lighting Behind Right Visual */}
      <div className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#72D92A]/[0.09] blur-[140px]" />

      <div className="relative max-w-[1380px] mx-auto px-6 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column (7 Cols): Technical Badge, Bold Uppercase Display Headline, CTAs & Metrics */}
          <div className="lg:col-span-7 space-y-8">
            {/* Monospace/Uppercase Technical Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-[#151A17] border border-white/10">
              <span className="w-2 h-2 rounded-full bg-[#A3FF12]" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-white/90">
                DIGITAL ARCHITECTURE &amp; WEB ENGINEERING
              </span>
            </div>

            {/* Large Bold Uppercase Display Headline */}
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[74px] font-bold uppercase tracking-[-0.03em] leading-[0.98] text-white">
              WE CONNECT BUSINESSES TO THE <span className="text-[#A3FF12]">DIGITAL WORLD.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-xl leading-relaxed">
              Building powerful websites and transforming outdated digital experiences into something extraordinary.
            </p>

            {/* CTA Button Group */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenProjectModal('Website Design & Development')}
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-[#A3FF12] text-[#080B0A] font-display font-bold text-sm uppercase tracking-wider hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 shadow-electric-sm cursor-pointer"
              >
                <span>Start Your Project</span>
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>

              <a
                href="#projects"
                className="inline-flex items-center justify-center px-7 py-4 rounded-lg bg-[#151A17]/70 border border-white/20 text-white font-display font-semibold text-sm uppercase tracking-wider hover:border-[#A3FF12] hover:text-[#A3FF12] transition-all duration-200"
              >
                Explore Our Work
              </a>
            </div>

            {/* Subtle Bottom Strip of Clean Agency Metrics */}
            <div className="pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
              <div>
                <div className="font-display text-2xl font-bold text-white tracking-tight">99.8%</div>
                <div className="text-xs text-[#9CA3AF] mt-0.5">Lighthouse Performance</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-white tracking-tight">40+</div>
                <div className="text-xs text-[#9CA3AF] mt-0.5">Digital Platforms Launched</div>
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-[#A3FF12] tracking-tight">Global Studio</div>
                <div className="text-xs text-[#9CA3AF] mt-0.5">Remote-First Engineering</div>
              </div>
            </div>
          </div>

          {/* Right Column (5 Cols): Interactive 3D Geometric Network Canvas with HUD Crosshairs */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              id="heroStage"
              ref={stageRef}
              className="relative w-full aspect-square max-w-[520px] bg-[#151A17]/40 border border-white/[0.08] rounded-2xl p-5 flex items-center justify-center overflow-hidden"
            >
              {/* Architectural HUD Corner Crosshairs */}
              <span className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-[#A3FF12]" />
              <span className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-[#A3FF12]" />
              <span className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-[#A3FF12]" />
              <span className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-[#A3FF12]" />

              {/* Minimalist Coordinate HUD Labels */}
              <div className="pointer-events-none absolute top-4 left-7 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#9CA3AF]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] animate-pulse" />
                <span>SYS.NODE // 01-48</span>
              </div>
              <div className="pointer-events-none absolute top-4 right-7 font-mono text-[10px] tracking-[0.14em] text-[#72D92A]">
                60FPS // MESH.ACTIVE
              </div>
              <div className="pointer-events-none absolute bottom-4 left-7 font-mono text-[10px] tracking-[0.14em] text-[#9CA3AF]">
                LAT.00 // LON.00
              </div>
              <div className="pointer-events-none absolute bottom-4 right-7 font-mono text-[10px] tracking-[0.14em] text-white/60">
                INTERACTIVE_3D
              </div>

              {/* Subtle Center Radial Glow */}
              <div className="pointer-events-none absolute w-64 h-64 rounded-full bg-[#A3FF12]/[0.08] blur-3xl" />

              {/* 60fps HTML5 Canvas 3D Geometric Network */}
              <canvas id="network3DCanvas" ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
