import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ComponentType, type FormEvent, type MouseEvent, type ReactNode } from "react";
import {
  ArrowDown, ArrowUpRight, BadgeCheck, BarChart3, Camera, ChevronRight,
  Clapperboard, Download, Globe2, Instagram, Linkedin, Mail, MapPin,
  Building2, Laptop, MessageCircle, Play, Rocket, Sparkles, X, Zap,
} from "lucide-react";

import cvAsset from "@/assets/curriculo-mateus-lana.pdf.asset.json";
import portraitAsset from "@/assets/mateus-lana.jpg.asset.json";
import p01 from "@/assets/projeto-01.jpg.asset.json";
import p04 from "@/assets/projeto-04.jpg.asset.json";
import p09 from "@/assets/projeto-09.jpg.asset.json";
import p11 from "@/assets/projeto-11.jpg.asset.json";
import p15 from "@/assets/projeto-15.jpg.asset.json";
import p16 from "@/assets/projeto-16.jpg.asset.json";
import p17 from "@/assets/projeto-17.jpg.asset.json";
import p18 from "@/assets/projeto-18.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Mateus Lana | Marketing, Comunicação & Audiovisual" },
    { name: "description", content: "Portfólio de Mateus Lana: branding, mídias sociais, audiovisual, turismo e comunicação pública." },
    { property: "og:title", content: "Mateus Lana | Marketing, Comunicação & Audiovisual" },
    { property: "og:description", content: "Direção criativa e execução técnica para marcas, cultura, turismo e gestão pública." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: Portfolio,
});

const skillGroups = [
  { name: "Design & Identidade", tools: "Photoshop · Illustrator · Canva · Figma", value: 100 },
  { name: "Edição & Color", tools: "Premiere Pro · DaVinci Resolve · CapCut", value: 100 },
  { name: "Motion Graphics", tools: "After Effects", value: 80 },
  { name: "3D & Movimento", tools: "Blender · Motion 3D", value: 70 },
];

const competencies = [
  { icon: Clapperboard, title: "Audiovisual", text: "Drone DJI, edição cinematográfica, motion graphics e fotografia." },
  { icon: Sparkles, title: "Criatividade & Inovação", text: "Inteligência artificial, gestão de projetos, branding e copywriting." },
  { icon: BarChart3, title: "Tráfego & Dados", text: "Google Ads, Analytics, Meta, TikTok, LinkedIn Ads e Power BI." },
  { icon: Globe2, title: "Idiomas", text: "Espanhol C1 · Inglês B1" },
];

const qualificationTicker = [
  "Operador de aeronaves não tripuladas — Drone (Asa Rotativa)",
  "Código SARPAS RUXHSB",
  "Carteira Nacional de Habilitação — Categoria B",
  "Audiovisual — Captação e operação de Drone DJI",
  "Edição de vídeo cinematográfica · Motion Graphics · Fotografia",
  "Criatividade & Inovação — Inteligência Artificial · Gestão de Projetos · Branding · Copywriting",
  "Ferramentas Visuais — Adobe Premiere Pro · After Effects · Photoshop · Canva",
  "Tráfego & Dados — Google Ads · Google Analytics · TikTok Ads · LinkedIn Ads · Facebook Ads · Power BI",
  "Motion 3D",
];

const projects = [
  { title: "Copa Melo Viana", category: "Branding", image: p01.url, label: "Campanha esportiva" },
  { title: "Saúde Pública", category: "Gestão Pública & Turismo", image: p04.url, label: "Comunicação de serviço" },
  { title: "Semana Santa", category: "Gestão Pública & Turismo", image: p09.url, label: "Patrimônio e cultura" },
  { title: "Odontopediatria", category: "Branding", image: p11.url, label: "Campanha institucional" },
  { title: "Novembro Negro", category: "Motion", image: p15.url, label: "Memória e reparação" },
  { title: "Museu do Escravo", category: "Gestão Pública & Turismo", image: p16.url, label: "Programação cultural" },
  { title: "Desafio Xtreme", category: "Audiovisual / Drone", image: p17.url, label: "Esporte e território" },
  { title: "Quilombano Século XXI", category: "Gestão Pública & Turismo", image: p18.url, label: "Cultura e identidade" },
];

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const numberRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = numberRef.current;
    if (!node) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCount(value);
      } else {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / 1250, 1);
          setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      }
      observer.disconnect();
    }, { threshold: .7 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={numberRef} className="tabular-nums" aria-label={`${value}${suffix}`}>{count}{suffix}</span>;
}

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const move = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const rx = ((event.clientY - rect.top) / rect.height - .5) * -6;
    const ry = ((event.clientX - rect.left) / rect.width - .5) * 6;
    card.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };
  return <article onMouseMove={move} onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }} className={`interactive-card transition-[transform,box-shadow,border-color] duration-300 hover:border-primary/40 hover:shadow-[0_18px_65px_color-mix(in_oklab,var(--primary)_12%,transparent)] ${className}`}>{children}</article>;
}

const moveSpotlight = (event: MouseEvent<HTMLDivElement>) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  el.style.setProperty("--spot-size", "200px");
};

function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const [sent, setSent] = useState(false);
  const cursorTrailRef = useRef<HTMLCanvasElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let scrollFrame = 0;
    const updateScrollEffects = () => {
      setScrolled(window.scrollY > 60);
      const timeline = timelineRef.current;
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const travel = Math.max(rect.height + window.innerHeight * .3, 1);
        const progress = Math.min(Math.max((window.innerHeight * .72 - rect.top) / travel, 0), 1);
        timeline.style.setProperty("--timeline-progress", `${progress}`);
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(updateScrollEffects);
    };
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(scrollFrame); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let pointerFrame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let angle = 0, targetAngle = 0, thrust = 0;
    let initialized = false;
    let lastTime = 0;
    const root = document.documentElement;
    const animatePointer = (now: number) => {
      const elapsed = Math.min(now - (lastTime || now - 16), 32);
      lastTime = now;
      const follow = 1 - Math.exp(-elapsed / 24);
      const turn = 1 - Math.exp(-elapsed / 85);
      const distance = Math.hypot(targetX - x, targetY - y);
      x += (targetX - x) * follow;
      y += (targetY - y) * follow;
      // Rotate through the shortest arc, including across the -180/180 boundary.
      const angleDelta = ((targetAngle - angle + 540) % 360 + 360) % 360 - 180;
      angle += angleDelta * turn;
      thrust += (Math.min(distance / 55, 1) - thrust) * follow;
      root.style.setProperty("--cursor-x", `${x}px`);
      root.style.setProperty("--cursor-y", `${y}px`);
      root.style.setProperty("--cursor-angle", `${angle}deg`);
      root.style.setProperty("--rocket-thrust", `${thrust.toFixed(3)}`);
      if (distance > .1 || Math.abs(angleDelta) > .1 || thrust > .005) {
        pointerFrame = requestAnimationFrame(animatePointer);
      } else {
        pointerFrame = 0;
        lastTime = 0;
      }
    };
    const updatePointer = (event: globalThis.MouseEvent) => {
      const deltaX = event.clientX - targetX;
      const deltaY = event.clientY - targetY;
      if (initialized && Math.hypot(deltaX, deltaY) > 2) {
        targetAngle = Math.atan2(deltaY, deltaX) * 180 / Math.PI + 45;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      if (!initialized) { x = targetX; y = targetY; initialized = true; }
      root.style.setProperty("--cursor-opacity", "1");
      if (!pointerFrame) pointerFrame = requestAnimationFrame(animatePointer);
    };
    const hidePointer = () => {
      root.style.setProperty("--cursor-opacity", "0");
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      lastTime = 0;
      initialized = false;
    };
    window.addEventListener("mousemove", updatePointer, { passive: true });
    window.addEventListener("blur", hidePointer);
    document.documentElement.addEventListener("mouseleave", hidePointer);
    return () => {
      window.removeEventListener("mousemove", updatePointer);
      window.removeEventListener("blur", hidePointer);
      document.documentElement.removeEventListener("mouseleave", hidePointer);
      cancelAnimationFrame(pointerFrame);
      root.style.setProperty("--cursor-opacity", "0");
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const canvas = cursorTrailRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    type TrailPoint = { x: number; y: number; born: number };
    const points: TrailPoint[] = [];
    const lifetime = 520;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let scale = 1;

    const resize = () => {
      scale = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const addPoint = (event: globalThis.PointerEvent) => {
      const last = points.at(-1);
      const distance = last ? Math.hypot(event.clientX - last.x, event.clientY - last.y) : 99;
      if (distance > 3) points.push({ x: event.clientX, y: event.clientY, born: performance.now() });
      if (points.length > 32) points.shift();
    };

    const draw = (now: number) => {
      context.clearRect(0, 0, width, height);
      while (points[0] && now - points[0].born > lifetime) points.shift();

      if (points.length > 1) {
        const primary = getComputedStyle(document.documentElement).getPropertyValue("--primary").trim();
        const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
        const trace = (stroke: string, lineWidth: number, opacity: number) => {
          context.beginPath();
          context.moveTo(points[0]?.x ?? 0, points[0]?.y ?? 0);
          for (let index = 1; index < points.length - 1; index += 1) {
            const current = points[index];
            const next = points[index + 1];
            if (!current || !next) continue;
            context.quadraticCurveTo(current.x, current.y, (current.x + next.x) / 2, (current.y + next.y) / 2);
          }
          const tip = points.at(-1);
          if (tip) context.lineTo(tip.x, tip.y);
          context.strokeStyle = stroke;
          context.lineWidth = lineWidth;
          context.lineCap = "round";
          context.lineJoin = "round";
          context.globalAlpha = opacity;
          context.stroke();
        };
        const oldestAge = Math.min((now - (points[0]?.born ?? now)) / lifetime, 1);
        trace(accent, 12, .08 * (1 - oldestAge * .45));
        trace(primary, 4, .72 * (1 - oldestAge * .35));
        context.globalAlpha = 1;
      }
      animationFrame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", addPoint, { passive: true });
    animationFrame = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", addPoint);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const moveHero = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--hero-x", `${((event.clientX - rect.left) / rect.width - .5).toFixed(3)}`);
    event.currentTarget.style.setProperty("--hero-y", `${((event.clientY - rect.top) / rect.height - .5).toFixed(3)}`);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (event.currentTarget.checkValidity()) setSent(true);
  };

  return (
    <main className="mesh-bg min-h-screen text-foreground">
      <canvas ref={cursorTrailRef} aria-hidden className="cursor-trail pointer-events-none fixed inset-0 z-30" />
      <div aria-hidden className="cursor-aura pointer-events-none fixed left-0 top-0 z-30" />
      <span aria-hidden data-testid="rocket-cursor" className="rocket-cursor pointer-events-none fixed left-0 top-0 z-50 grid place-items-center"><span className="rocket-exhaust"/><Rocket className="rocket-body size-6" strokeWidth={1.8} /></span>
      <div aria-hidden className="aurora-field">
        <span className="aurora-blob aurora-blob-a" />
        <span className="aurora-blob aurora-blob-b" />
        <span className="aurora-blob aurora-blob-c" />
        <span className="aurora-sweep" />
        <span className="aurora-grain" />
      </div>
      <div aria-hidden className="grid-lines pointer-events-none fixed inset-0 z-0 opacity-20" />

      <header className={`fixed inset-x-0 top-0 z-40 mx-auto transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
        <div className={`glass-panel mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 ${scrolled ? "h-14 rounded-lg shadow-xl" : "h-16 border-transparent bg-transparent backdrop-blur-none"}`}>
          <a href="#inicio" className="font-extrabold text-foreground">ML<span className="text-primary">.</span></a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-7 text-xs font-semibold text-muted-foreground md:flex">
            <a href="#expertise" className="nav-link">Expertise</a><a href="#experiencia" className="nav-link">Experiência</a><a href="#projetos" className="nav-link">Projetos</a><a href="#contato" className="nav-link">Contato</a>
          </nav>
          <a href="#contato" className="rounded-md border border-primary/35 px-4 py-2 text-xs font-bold text-primary transition-colors hover:bg-accent-soft">Vamos conversar</a>
        </div>
      </header>

      <section ref={heroRef} onMouseMove={moveHero} onMouseLeave={(event) => { event.currentTarget.style.setProperty("--hero-x", "0"); event.currentTarget.style.setProperty("--hero-y", "0"); }} id="inicio" className="hero-depth relative z-10 mx-auto grid min-h-[min(94svh,960px)] max-w-7xl items-center gap-12 px-5 pb-20 pt-32 lg:grid-cols-[1.22fr_.78fr] lg:px-8">
        <div className="hero-copy reveal reveal-left max-w-4xl">
          <div className="mb-7 flex flex-wrap items-center gap-3 text-xs font-semibold text-muted-foreground"><span className="text-primary">PORTFÓLIO / 2026</span><span className="h-px w-12 bg-border"/><span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5"/> Belo Vale — MG</span></div>
          <h1 className="kinetic-title text-glow text-[clamp(3.8rem,9vw,8.4rem)] font-extrabold leading-[.8] text-foreground">MATEUS<br/><span className="text-primary">LANA</span></h1>
          <p className="mt-9 max-w-3xl border-l border-primary/60 pl-5 text-[clamp(1.15rem,2.1vw,1.8rem)] font-medium leading-tight text-foreground">Especialista em Marketing, Comunicação <span className="text-muted-foreground">& Audiovisual.</span></p>
          <p className="prose-justify mt-5 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">Direção criativa e execução técnica de campanhas que conectam fotografia, edição cinematográfica, design, cultura e inovação na gestão pública.</p>
          <div className="availability-list mt-7 flex flex-wrap gap-3 text-xs"><span className="availability-badge glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5"><i className="size-2 animate-[pulse-ring_2s_infinite] rounded-full bg-primary"/>Disponibilidade flexível de horário</span><span className="availability-badge glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5"><Globe2 className="size-3.5 text-primary"/>Aberto à mudança de cidade</span><span className="availability-badge glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5"><Laptop className="size-3.5 text-primary"/>Disponível para home office</span><span className="availability-badge glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5"><Building2 className="size-3.5 text-primary"/>Disponível para modelo híbrido</span></div>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#projetos" className="shimmer-button inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground">Explorar projetos <ArrowDown className="size-4"/></a><a href={cvAsset.url} download target="_blank" rel="noreferrer" className="glass-panel inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-sm font-bold text-foreground transition-colors hover:border-primary/40"><Download className="size-4"/> Baixar CV</a></div>
        </div>
        <div className="hero-portrait reveal reveal-scale relative mx-auto w-full max-w-md lg:mr-0" style={{ transitionDelay:"120ms" }}>
          <div className="portrait-frame glass-panel neon-shadow relative overflow-hidden rounded-lg p-2"><div className="spotlight-portrait relative aspect-[4/5] overflow-hidden rounded-md" onMouseMove={moveSpotlight} onMouseLeave={(e)=>e.currentTarget.style.setProperty("--spot-size","0px")}><img src={portraitAsset.url} alt="Retrato profissional de Mateus Lana" className="size-full object-cover object-top"/><img src={portraitAsset.url} alt="" aria-hidden className="spotlight-grayscale size-full object-cover object-top"/></div><div className="absolute inset-x-5 bottom-5 flex items-end justify-between rounded-md border border-border bg-background/80 p-4 backdrop-blur-xl"><div><p className="text-[10px] font-bold text-primary">DIREÇÃO CRIATIVA</p><p className="mt-1 text-sm font-semibold">27 anos · Minas Gerais</p></div><BadgeCheck className="size-5 text-primary"/></div></div>
        </div>
      </section>

      <section aria-label="Qualificações e ferramentas" className="qualification-ticker relative z-10 overflow-hidden border-y border-border bg-background/90 py-4">
        <div className="ticker-track flex w-max items-center" aria-hidden="true">
          {[0, 1].map((copy) => <div key={copy} className="flex shrink-0 items-center">
            {qualificationTicker.map((item) => <div key={`${copy}-${item}`} className="flex shrink-0 items-center">
              <span className="whitespace-nowrap px-7 text-[11px] font-semibold uppercase text-foreground/85 md:px-9 md:text-xs">{item}</span>
              <span className="size-1.5 shrink-0 rotate-45 bg-primary shadow-[0_0_10px_var(--primary)]" />
            </div>)}
          </div>)}
        </div>
      </section>

      <section aria-label="Destaques" className="relative z-10 border-y border-border bg-surface/45"><div className="stats-grid mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-border px-0 sm:grid-cols-4 sm:divide-y-0 lg:px-0">{[["03+","anos em comunicação"],["04","núcleos de expertise"],["C1","espanhol"],["B1","inglês"]].map(([n,l])=><div key={l} className="stats-item reveal px-5 py-8 text-center sm:text-left"><strong className="text-3xl text-primary">{n}</strong><p className="mt-1 text-[10px] font-bold uppercase text-muted-foreground">{l}</p></div>)}</div></section>

      <section id="expertise" className="section-shell relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <SectionTitle index="01" label="Domínio técnico" title="Ferramentas que transformam intenção em impacto." />
        <div className="skill-grid mt-14 grid gap-4 md:grid-cols-2">{skillGroups.map((skill, i)=><TiltCard key={skill.name} className="reveal reveal-scale glass-panel skill-card rounded-lg p-7" ><div className="flex items-start justify-between gap-4"><div><p className="text-lg font-bold">{skill.name}</p><p className="mt-2 text-xs leading-5 text-muted-foreground">{skill.tools}</p></div><span className="skill-number text-3xl font-extrabold text-primary"><AnimatedNumber value={skill.value} suffix="%"/></span></div><div className="mt-7 h-1 overflow-hidden rounded-full bg-muted"><div className="skill-progress h-full rounded-full bg-primary" style={{ "--skill-width":`${skill.value}%`, "--skill-delay":`${i*120}ms` } as React.CSSProperties}/></div></TiltCard>)}</div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{competencies.map((item)=><TiltCard key={item.title} className="reveal reveal-rise glass-panel competency-card rounded-lg p-6"><item.icon className="card-icon size-6 text-primary"/><h3 className="mt-8 font-bold">{item.title}</h3><p className="prose-justify mt-3 text-xs leading-6 text-muted-foreground">{item.text}</p></TiltCard>)}</div>
      </section>

      <section id="experiencia" className="section-band relative z-10 border-y border-border bg-surface/40"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle index="02" label="Trajetória" title="Experiência construída no território."/><div ref={timelineRef} className="timeline-track relative mt-16 max-w-4xl">{[
        {date:"2023 — ATUAL", role:"Assessor de Comunicação", org:"Prefeitura Municipal de Belo Vale · Secretaria de Cultura e Turismo", text:"Gestão de comunicação institucional, campanhas e relatórios visuais. Administração de editais PNAB via Fundo Municipal de Cultura, coordenação de eventos e promoção de patrimônios históricos, incluindo o Museu do Escravo."},
        {date:"2022 — 2024", role:"Instrutor de Arte e Cultura", org:"APPA Arte e Cultura", text:"Interpretação do patrimônio, acompanhamento de visitantes e elaboração de atividades socioculturais educativas, além da gestão da comunicação e redação oficial para visitas técnicas."}
      ].map((job, index)=><article key={job.role} className="reveal timeline-item relative mb-14 pl-12" style={{ transitionDelay:`${index*180}ms` }}><span className="timeline-node absolute left-0 top-1 size-[15px] rounded-full border-4 border-background bg-primary"/><p className="text-xs font-bold text-primary">{job.date}</p><h3 className="mt-3 text-2xl font-bold">{job.role}</h3><p className="mt-2 text-sm font-semibold text-foreground/75">{job.org}</p><p className="prose-justify mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">{job.text}</p></article>)}</div></div></section>

      <section className="section-shell relative z-10 mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle index="03" label="Formação" title="Conhecimento em movimento."/><div className="education-panel mt-14 overflow-hidden rounded-lg border border-border bg-border">{[
        ["Tecnólogo em Marketing","Multivix Serra · 2019 — 2021"]
      ].map(([title,desc],i)=><div key={title} className="reveal bg-background p-7"><span className="text-xs font-bold text-primary">0{i+1}</span><h3 className="mt-8 text-lg font-bold">{title}</h3><p className="mt-2 text-xs text-muted-foreground">{desc}</p></div>)}</div></section>

      <section id="projetos" className="section-band relative z-10 border-y border-border bg-surface/40"><div className="mx-auto max-w-7xl px-5 lg:px-8"><SectionTitle index="04" label="Portfólio selecionado" title="Comunicação que ocupa espaço."/><div className="project-grid mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">{projects.map((project, index)=><TiltCard key={project.title} className={`reveal reveal-scale project-card group relative cursor-pointer overflow-hidden rounded-lg border border-border bg-card ${index === 0 || index === 5 ? "lg:col-span-6" : "lg:col-span-3"}`} ><button onClick={()=>setSelected(project)} className="block w-full text-left" aria-label={`Abrir projeto ${project.title}`}><div className={`relative overflow-hidden ${index === 0 || index === 5 ? "aspect-[16/10]" : "aspect-[4/5]"}`}><img src={project.image} alt={`Peça do projeto ${project.title}`} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105"/><span className="project-play absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-border bg-background/80 text-primary backdrop-blur-md"><Play className="size-4 fill-current"/></span><div className="project-caption absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/85 to-transparent p-5 pt-24"><p className="text-[10px] font-bold uppercase text-primary">{project.category}</p><h3 className="mt-2 text-lg font-bold">{project.title}</h3><p className="mt-1 text-xs text-muted-foreground">{project.label}</p></div></div></button></TiltCard>)}</div></div></section>

      <section id="contato" className="section-shell relative z-10 mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[.8fr_1.2fr] lg:px-8"><div className="reveal"><p className="text-xs font-bold text-primary">05 / CONTATO</p><h2 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">Uma boa ideia merece ganhar o mundo.</h2><p className="prose-justify mt-5 max-w-md text-sm leading-7 text-muted-foreground">Projetos de marca, campanhas, audiovisual e comunicação territorial começam com uma conversa.</p><div className="social-links mt-10 flex gap-3">{socialLinks.map(({ Icon, label })=><a key={label} href="#contato" aria-label={label} title={label} className="glass-panel grid size-11 place-items-center rounded-md text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary"><Icon className="size-4"/></a>)}</div></div><form onSubmit={submit} className="contact-panel reveal glass-panel rounded-lg p-6 md:p-8"><div className="grid gap-5 md:grid-cols-2"><Field label="Nome" name="name" placeholder="Seu nome"/><Field label="E-mail" name="email" type="email" placeholder="voce@empresa.com"/><div className="md:col-span-2"><label className="text-xs font-bold text-muted-foreground" htmlFor="message">Mensagem</label><textarea id="message" name="message" required minLength={10} rows={5} placeholder="Conte um pouco sobre o projeto" className="mt-2 w-full resize-none rounded-md border border-input bg-background/55 px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"/></div></div><button type="submit" className="shimmer-button mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-extrabold text-primary-foreground">{sent?"Mensagem preparada":"Enviar mensagem"}<ArrowUpRight className="size-4"/></button>{sent&&<p role="status" className="mt-3 text-center text-xs text-primary">Tudo certo — seus dados foram validados.</p>}</form></section>

      <footer className="relative z-10 border-t border-border px-5 py-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-xs text-muted-foreground md:flex-row"><p>© 2026 Mateus Lana. Todos os direitos reservados.</p><p>Marketing · Comunicação · Audiovisual</p></div></footer>

      {selected&&<div role="dialog" aria-modal="true" aria-label={selected.title} className="fixed inset-0 z-50 grid place-items-center bg-background/90 p-4 backdrop-blur-xl" onClick={()=>setSelected(null)}><div className="glass-panel relative max-h-[92vh] w-full max-w-4xl overflow-auto rounded-lg" onClick={(e)=>e.stopPropagation()}><button onClick={()=>setSelected(null)} aria-label="Fechar" className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-background/80 text-foreground backdrop-blur"><X className="size-5"/></button><div className="grid md:grid-cols-[1.1fr_.9fr]"><img src={selected.image} alt={selected.title} className="h-full max-h-[82vh] w-full object-contain bg-background"/><div className="flex flex-col justify-end p-8"><p className="text-xs font-bold text-primary">{selected.category}</p><h2 className="mt-3 text-3xl font-extrabold">{selected.title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{selected.label}. Projeto visual desenvolvido para comunicação pública e conexão direta com a comunidade.</p><button onClick={()=>setSelected(null)} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary">Voltar à galeria <ChevronRight className="size-4"/></button></div></div></div></div>}
    </main>
  );
}

const socialLinks: { Icon: ComponentType<{ className?: string }>; label: string }[] = [
  { Icon: Linkedin, label: "LinkedIn" },
  { Icon: Instagram, label: "Instagram" },
  { Icon: MessageCircle, label: "WhatsApp" },
  { Icon: Mail, label: "E-mail" },
];

function SectionTitle({ index, label, title }: { index: string; label: string; title: string }) {
  return <div className="section-title reveal grid gap-5 md:grid-cols-[.32fr_1fr]"><p className="flex items-center gap-3 text-xs font-bold text-primary"><span>{index}</span><span className="h-px w-8 bg-primary/45"/>{label.toUpperCase()}</p><h2 className="max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">{title}</h2></div>;
}

function Field({ label, name, type="text", placeholder }: { label:string; name:string; type?:string; placeholder:string }) {
  return <div><label className="text-xs font-bold text-muted-foreground" htmlFor={name}>{label}</label><input id={name} name={name} type={type} required className="mt-2 w-full rounded-md border border-input bg-background/55 px-4 py-3 text-sm outline-none transition invalid:not-placeholder-shown:border-destructive focus:border-primary focus:ring-2 focus:ring-primary/15" placeholder={placeholder}/></div>;
}