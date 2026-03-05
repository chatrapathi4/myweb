import { Github, Linkedin } from "lucide-react";
import { useEffect, useRef, useCallback } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  // Store actual mouse position and current animated positions
  const mousePos = useRef({ x: 0.5, y: 0.5 });
  const orb1Pos = useRef({ x: 65, y: 33 });
  const orb2Pos = useRef({ x: 30, y: 60 });
  const orb3Pos = useRef({ x: 50, y: 50 });
  const animFrameRef = useRef<number>(0);

  const lerp = (start: number, end: number, factor: number) =>
    start + (end - start) * factor;

  const animate = useCallback(() => {
    const mx = mousePos.current.x * 100;
    const my = mousePos.current.y * 100;

    // Each orb chases the cursor at different speeds
    orb1Pos.current.x = lerp(orb1Pos.current.x, mx, 0.08);
    orb1Pos.current.y = lerp(orb1Pos.current.y, my, 0.08);

    orb2Pos.current.x = lerp(orb2Pos.current.x, mx, 0.05);
    orb2Pos.current.y = lerp(orb2Pos.current.y, my, 0.05);

    orb3Pos.current.x = lerp(orb3Pos.current.x, mx, 0.03);
    orb3Pos.current.y = lerp(orb3Pos.current.y, my, 0.03);

    if (orb1Ref.current) {
      orb1Ref.current.style.left = `${orb1Pos.current.x}%`;
      orb1Ref.current.style.top = `${orb1Pos.current.y}%`;
    }
    if (orb2Ref.current) {
      orb2Ref.current.style.left = `${orb2Pos.current.x}%`;
      orb2Ref.current.style.top = `${orb2Pos.current.y}%`;
    }
    if (orb3Ref.current) {
      orb3Ref.current.style.left = `${orb3Pos.current.x}%`;
      orb3Ref.current.style.top = `${orb3Pos.current.y}%`;
    }

    animFrameRef.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mousePos.current.x = (e.clientX - rect.left) / rect.width;
      mousePos.current.y = (e.clientY - rect.top) / rect.height;
    };

    section.addEventListener("mousemove", handleMouseMove);
    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      section.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [animate]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Deep layered background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]" />
      
      {/* Gradient Orbs - dynamically follow cursor */}
      <div
        ref={orb1Ref}
        className="absolute w-[600px] h-[600px] rounded-full blur-[180px] -translate-x-1/2 -translate-y-1/2 pointer-events-none will-change-[left,top]"
        style={{ left: '65%', top: '33%', background: 'radial-gradient(circle, hsl(var(--primary) / 0.12), transparent 70%)' }}
      />
      <div
        ref={orb2Ref}
        className="absolute w-[500px] h-[500px] rounded-full blur-[160px] -translate-x-1/2 -translate-y-1/2 pointer-events-none will-change-[left,top]"
        style={{ left: '30%', top: '60%', background: 'radial-gradient(circle, hsl(200 80% 55% / 0.08), transparent 70%)' }}
      />
      <div
        ref={orb3Ref}
        className="absolute w-[700px] h-[350px] rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 pointer-events-none will-change-[left,top]"
        style={{ left: '50%', top: '50%', background: 'radial-gradient(circle, hsl(170 70% 50% / 0.05), transparent 70%)' }}
      />
      
      {/* Noise Overlay */}
      <div className="absolute inset-0 noise pointer-events-none" />
      
      {/* Dot Pattern (modern 2026 alternative to grid) */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(hsl(var(--foreground) / 0.4) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      {/* Top fade for nav blend */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent z-[1]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 pt-24 pb-32">
        <div className="flex flex-col items-center text-center">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-500/5 border border-emerald-500/15 backdrop-blur-sm mb-12 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs text-emerald-400/90 font-medium tracking-widest uppercase">Open to work</span>
          </div>

          {/* Eyebrow */}
          <p className="text-sm md:text-base text-muted-foreground font-medium tracking-widest uppercase mb-6 animate-fade-in-up">
            AI & Full Stack Developer
          </p>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter mb-8 animate-fade-in-up text-balance leading-[0.9]">
            <span className="block text-foreground">Hi, I'm</span>
            <span className="block text-gradient mt-2">Chatrapathi</span>
          </h1>

          {/* Description */}
          <p className="max-w-xl text-base md:text-lg text-muted-foreground mb-12 animate-fade-in-up animation-delay-100 leading-relaxed text-balance">
            I build intelligent applications at the intersection of 
            <span className="text-foreground/90 font-medium">artificial intelligence</span> and 
            <span className="text-foreground/90 font-medium">modern web technologies</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-16 animate-fade-in-up animation-delay-200">
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover:brightness-110 transition-all duration-200 shadow-[0_0_0_1px_hsl(var(--primary)),0_4px_24px_-4px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_0_1px_hsl(var(--primary)),0_8px_40px_-4px_hsl(var(--primary)/0.5)] hover:-translate-y-0.5 active:translate-y-0"
            >
              View My Work
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-foreground/80 rounded-full border border-border/60 hover:border-foreground/20 hover:text-foreground hover:bg-foreground/[0.03] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Get in Touch
            </a>
          </div>

          {/* Social Links - minimal line style */}
          <div className="flex items-center gap-1 animate-fade-in-up animation-delay-300">
            <a
              href="https://github.com/chatrapathi4"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full text-muted-foreground/60 hover:text-foreground transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <span className="w-px h-4 bg-border/50 mx-1" />
            <a
              href="https://www.linkedin.com/in/chatrapathi-reddy-thigulla-0a63b6315/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full text-muted-foreground/60 hover:text-foreground transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - refined */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a href="#about" className="flex flex-col items-center gap-2 text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors duration-300 group">
          <span className="text-[10px] font-medium tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-current flex items-start justify-center p-1.5">
            <div className="w-0.5 h-1.5 bg-current rounded-full animate-bounce" />
          </div>
        </a>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animation-delay-100 { animation-delay: 0.15s; opacity: 0; }
        .animation-delay-200 { animation-delay: 0.3s; opacity: 0; }
        .animation-delay-300 { animation-delay: 0.45s; opacity: 0; }
        .animation-delay-400 { animation-delay: 0.6s; opacity: 0; }
      `}</style>
    </section>
  );
}
