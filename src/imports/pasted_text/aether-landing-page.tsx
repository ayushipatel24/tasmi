Build a single-page landing page for "Aether," an AI-powered web design agency, using React + Vite + TypeScript + Tailwind CSS v4. Pure black background on all sections below the hero. Surreal, cinematic, pastel-futurist aesthetic.

FONTS & DESIGN SYSTEM
Google Fonts import in index.css:
• Instrument Serif (italic weight) — headings
• Barlow (300, 400, 500, 600) — body

CSS Variables (:root):
--background: 0 0% 0%;
--foreground: 0 0% 100%;
--muted-foreground: 0 0% 100%;
--primary: 0 0% 100%;
--primary-foreground: 0 0% 0%;
--border: 0 0% 100% / 0.2;
--card: 0 0% 5%;
--card-foreground: 0 0% 100%;
--popover: 0 0% 0%;
--popover-foreground: 0 0% 100%;
--secondary: 0 0% 12%;
--secondary-foreground: 0 0% 100%;
--muted: 0 0% 8%;
--accent: 0 0% 12%;
--accent-foreground: 0 0% 100%;
--destructive: 0 70% 60%;
--destructive-foreground: 0 0% 100%;
--input: 0 0% 100%;
--ring: 0 0% 100%;
--radius: 9999px;

@theme inline maps --font-heading, --font-body, --font-sans all to Barlow/Instrument Serif.

@layer base: * { box-sizing: border-box; border-color: transparent; } — this prevents Tailwind v4's preflight from rendering faint white lines at section boundaries.

body uses font-family: Barlow, sans-serif; font-weight: 300; color: white; background: black; overflow-x: hidden;

LIQUID GLASS CSS
Two classes — .liquid-glass (subtle) and .liquid-glass-strong (heavier):

.liquid-glass:
background: rgba(255,255,255,0.04);
background-blend-mode: luminosity;
backdrop-filter: blur(8px);
-webkit-backdrop-filter: blur(8px);
box-shadow: inset 0 1px 1px rgba(255,255,255,0.10);
position: relative;
overflow: hidden;

::before — gradient border mask:
content: '';
position: absolute;
inset: 0;
border-radius: inherit;
padding: 1.4px;
background: linear-gradient(180deg,
  rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 20%,
  rgba(255,255,255,0.00) 40%, rgba(255,255,255,0.00) 60%,
  rgba(255,255,255,0.15) 80%, rgba(255,255,255,0.45) 100%);
-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
-webkit-mask-composite: xor;
mask-composite: exclude;
pointer-events: none;

.liquid-glass-strong: Same but backdrop-filter: blur(50px), box-shadow: 4px 4px 4px rgba(0,0,0,0.05), inset 0 1px 1px rgba(255,255,255,0.15), and gradient stops at 0.50/0.20 instead of 0.45/0.15.

.section-badge:
display: inline-block;
font-family: Barlow;
font-size: 0.75rem;
font-weight: 500;
color: white;
margin-bottom: 1rem;
padding: 0.25rem 0.875rem;
border-radius: 9999px;

.grain-overlay:
position: fixed;
inset: 0;
pointer-events: none;
z-index: 100;
opacity: 0.025;
— SVG fractalNoise data URI, background-size: 128px 128px.

Two drift keyframe animations (drift, drift2) for cloud blobs — .cloud-drift-1 at 18s, .cloud-drift-2 at 22s.

PARTICLE CANVAS (floating dust, hero only)
Canvas component ParticleCanvas — position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 2.
90 particles, each with r: random * 1.6 + 0.2, baseOpacity: random * 0.55 + 0.08, speed: random * 0.35 + 0.08, drift: (random - 0.5) * 0.25, phase: random * Math.PI * 2.
Each frame: y -= speed; x += drift; phase += 0.012. Wrap at canvas edges.
Draw as radial gradient from rgba(255,255,255,opacity) center to transparent at r * 2.5.
Opacity pulses via baseOpacity * (0.65 + 0.35 * sin(phase)).

PARTICLE TITLE (canvas typography)
Component ParticleTitle — canvas element, width: 100%; height: 230px; cursor: none; background: transparent.
Logic:
1. Wait for document.fonts.load("italic 80px 'Instrument Serif'").
2. Size canvas to offsetWidth × 230. fontSize = min(offsetWidth * 0.086, 90).
3. Render two lines of text to an offscreen canvas: "The Website Your Brand" and "Deserves", both centered at H/2 ± leading * 0.5. Leading = fontSize * 1.08.
4. Sample pixels at 3px stride — any pixel with alpha > 100 becomes a target point.
5. Each particle starts at a random x, and either above or below the canvas. Has tx, ty (target), vx, vy, r: random * 0.85 + 0.45, opacity: 0, phase.
6. Physics each frame: cursor repulsion within REPEL_RADIUS = 90, REPEL_STRENGTH = 7; spring back to target with SPRING = 0.055; friction FRICTION = 0.82.
When settled (within 2px of target), add gentle sine/cosine breathing drift. Opacity increments by +0.022 per frame up to 1.
7. Near cursor: draw a white radial glow at r * 4 radius, opacity scaled by nearFactor.
8. Draw solid white circle at radius r.
9. Mouse events: mousemove updates cursor position relative to canvas rect; mouseleave sends cursor to {-9999, -9999}.

NAVBAR
Wrap with a plain div for fixed positioning — position: fixed; top: 1rem; left: 50%; transform: translateX(-50%); width: calc(100% - 2rem); max-width: 56rem; z-index: 50.
Apply Framer Motion fade-in (y: -18 → 0, opacity: 0 → 1, duration: 1.1) to the inner pill only, not the positioning wrapper.

Inner pill: liquid-glass, border-radius: 9999px, px-5 h-14, display: flex; align-items: center;, adds deeper shadow on scroll (triggers after 30px).
• Left (flex: 1): "Aether" in Instrument Serif italic, text-white, text-xl, tracking-tight.
• Center (flex-shrink, auto): ["Services", "Work", "Process", "Pricing"] as anchor links — text-sm, text-white/75, hover:text-white, font-weight 400.
• Right (flex: 1, justify-end): solid white button — bg-white, text-black, rounded-full, px-5 py-1.5, text-sm, font-medium — "Get Started" + ArrowUpRight w-3.5 h-3.5.

HERO SECTION
height: 100vh; min-height: 600px; background: black; overflow: hidden.
Uses useScroll + useTransform for parallax: content y goes 0→45px, opacity 1→0 over scroll progress 0→0.6.

Video background — Cloudinary iframe, position: absolute; top: 0; left: 0; width: 100%; height: 56.25vw; border: none; pointer-events: none; z-index: 0.
URL: https://player.cloudinary.com/embed/?cloud_name=dgqsqiucd&public_id=Untitled_design_ydxlbl&autoplay=true&loop=true&muted=true&controls=false&showLogo=false&showJumpControls=false&hideContextMenu=true

Subtle darkening overlay: absolute inset-0 z-1 rgba(0,0,0,0.05).
<ParticleCanvas /> at z-index: 2.

Hero content — z-10, paddingTop: 110px, centered column:
• Badge: liquid-glass inline-flex items-center gap-2 rounded-full px-4 py-2 — "New" tag in white bg, black text, xs semibold; "Introducing AI-powered web design." in text-white/75 text-[0.82rem]. Animates from y:20, opacity:0 at delay 0.1s.
• <ParticleTitle /> in a maxWidth: 960px wrapper.
• Subtext motion.p: "Stunning design. Blazing performance. Built by AI, refined by experts. This is web design, wildly reimagined." — Barlow font-weight:300 text-[1rem] text-white/65, blur 8px→0 at delay 0.8s.
• Two CTAs at delay 1.1s: liquid-glass-strong rounded-full px-7 py-3 "Get Started" + ArrowUpRight; plain rounded-full px-5 py-3 text-white/60 "Watch the Film" + Play icon.

Bottom fade: position: absolute; z-index: 5; top: calc(56.25vw - 280px); height: 280px;
background: linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.9) 80%, black 100%).

SECTION 2 — INTRO (IntroSection)
background: black; py-28 md:py-36 px-6; text-center; overflow: hidden.

Video background — <video autoPlay loop muted playsInline> direct MP4, absolutely centered at top:50% left:50% width:70% height:70% translate(-50%,-50%), z-index: 0,
radial mask: radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 75%), objectFit: contain.
URL: https://res.cloudinary.com/dgqsqiucd/video/upload/v1773990554/14967453_1920_1080_30fps_nrgzdo.mp4

Content (max-w-3xl mx-auto z-2, staggered fade-up on scroll):
• Badge: <span className="section-badge">Trusted by modern brands</span>
• H2: "Design that feels like / a world, not a template." — Instrument Serif italic tracking-[-0.04em] leading-[0.92] text-5xl md:text-6xl lg:text-7xl.
• P: "We build web experiences that transcend the ordinary — / immersive, cinematic, and unmistakably yours." — Barlow font-weight:300 text-white/72 text-[1.05rem].
• Partners row: ["Luminary", "Celestia", "Vaulted", "Prism", "Aura", "Nocturne"] — text-sm tracking-widest uppercase Barlow font-weight:300 text-white/42 gap-8 md:gap-12.

Bottom fade: absolute bottom-0 left-0 right-0 z-3 height:300px linear-gradient(to bottom, transparent, black).

SECTION 3 — HOW IT WORKS (HowItWorksSection)
background: black. Inner div: relative overflow-hidden py-40 md:py-56 px-6.

Video background — Cloudinary iframe, position: absolute; top: -12%; left: 0; width: 100%; height: 124%; border: none; pointer-events: none; z-index: 0.
URL: https://player.cloudinary.com/embed/?cloud_name=dgqsqiucd&public_id=Untitled_design_2_elcyul&autoplay=true&loop=true&muted=true&controls=false&showLogo=false&showJumpControls=false&hideContextMenu=true

Top+bottom fade overlay: absolute inset-0 z-1 background: linear-gradient(to bottom, black 0%, transparent 45%, transparent 55%, black 100%).

Content (max-w-5xl mx-auto text-center z-2, staggered fade-up):
• Badge: "How It Works"
• H2: "You imagine it. / We shape it." — same heading style.
• P: "From concept to launch, our AI-guided process turns direction into a site that feels polished, cinematic, and alive." — Barlow font-weight:300 text-white/70 text-[1.05rem] max-w-xl mx-auto.

SECTION 4 — FEATURES (FeaturesSection)
background: black; py-28 md:py-36 px-6; overflow: hidden.

Video background — same MP4 as Section 2, but <video> with objectFit: cover, position: absolute; top:50% left:50% width:60% height:60% translate(-50%,-50%) z-0,
radial mask: radial-gradient(ellipse 80% 80% at 50% 50%, black 15%, transparent 72%).

Content (max-w-4xl mx-auto z-1):
• Header (centered, mb-14): badge "Capabilities", H2 "Built with beauty / and performance in balance." — same heading style.
• Cards grid: grid md:grid-cols-2 gap-5 max-w-3xl mx-auto.

4 cards, each motion.div — fade-up on scroll, delay: i * 0.1, whileHover: { y: -6 }.
Style: rounded-3xl p-7 relative overflow-hidden, background linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02)), backdropFilter: blur(40px),
border: 1px solid rgba(255,255,255,0.09), boxShadow: 0 1px 0 rgba(255,255,255,0.08) inset, 0 20px 60px rgba(0,0,0,0.5).

Each card contains:
• Shimmer line: absolute top-0 left-6 right-6 h-px background: linear-gradient(to right, transparent, rgba(255,255,255,0.18), transparent).
• Hover glow: absolute inset-0 opacity-0 group-hover:opacity-100 duration-700 — radial-gradient white at top-left.
• Number: absolute top-6 right-7 — "01" through "04", Barlow font-weight:300 text-white/20 text-xs tracking-[0.05em].
• Icon container: w-11 h-11 rounded-2xl mb-5, background linear-gradient(135deg, rgba(255,255,255,0.09), rgba(255,255,255,0.03)), border: 1px solid rgba(255,255,255,0.12), color: rgba(255,255,255,0.75).
• Title: Barlow font-medium text-[0.95rem] text-white mb-2.5 tracking-[-0.01em].
• Description: Barlow font-weight:300 text-[0.85rem] text-white/45 leading-relaxed.

Card data (use lucide-react icons — Eye, Sparkles, Zap, Package):
1. Eye — "Cinematic Visual Systems" — "Immersive layouts, motion, and atmosphere that feel authored, not assembled. Every pixel placed with intent."
2. Sparkles — "AI-Led Creative Direction" — "We turn prompts, references, and brand signals into cohesive visual experiences that feel unmistakably yours."
3. Zap — "Fast Iteration" — "Explore ambitious directions quickly without losing polish. Rapid cycles, high fidelity, always."
4. Package — "Production-Ready Output" — "Refined front-end builds designed for responsiveness, clarity, and launch. No handoff headaches."

CTA SECTION
background: black; py-28 md:py-40 px-6.
max-w-3xl mx-auto text-center, staggered fade-up.

• Badge: "Begin"
• H2: "Your next website / starts here." — Instrument Serif italic tracking-[-0.04em] leading-[0.9] text-5xl md:text-6xl lg:text-7xl.
• P: "Book a free strategy call and explore what AI-powered design can become." — Barlow font-weight:300 text-white/70 text-[1.05rem] max-w-md mx-auto mb-10.
• Two buttons: liquid-glass-strong rounded-full px-8 py-3.5 "Book a Call" + ArrowUpRight; liquid-glass rounded-full px-8 py-3.5 text-white/80 font-light "View Pricing" + ChevronRight.

FOOTER
background: black; px-6 pb-10.
max-w-5xl mx-auto.

Horizontal rule: h-px w-full mb-8; background: rgba(255,255,255,0.12).

Two-column row: flex flex-col md:flex-row items-center justify-between gap-4.
• Left: "© 2026 Aether Design. All rights reserved." — Barlow font-weight:300 text-white/38 text-xs.
• Right: ["Privacy", "Terms", "Contact"] as <a href="#"> links — flex items-center gap-6; Barlow font-weight:300 text-xs color: rgba(255,255,255,0.38); hover:text-white/70 transition-colors duration-200.