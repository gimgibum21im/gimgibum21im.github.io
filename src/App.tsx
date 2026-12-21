import { createSignal, For, onCleanup, onMount } from "solid-js";
import * as THREE from "three";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Boxes, Cloud, Code2, Cpu,
  Database, Github, Layers3, Menu, Network, Server, ShieldCheck,
  Sparkles, Terminal, Workflow, X, Zap
} from "lucide-solid";

const navItems = [
  ["about", "소개"], ["stack", "기술 스택"], ["projects", "프로젝트"], ["journey", "성장 기록"]
];
const skillGroups = [
  { icon: Cloud, name: "Cloud & AWS", desc: "안정성과 확장성을 고려한 클라우드 인프라 설계", tags: ["AWS", "EC2", "ALB", "RDS", "S3", "CloudFront", "VPC"] },
  { icon: Terminal, name: "DevOps & Platform", desc: "개발부터 배포와 운영까지 이어지는 자동화", tags: ["Linux", "Docker", "Git", "GitHub Actions", "CI/CD"] },
  { icon: Code2, name: "Backend Engineering", desc: "서비스의 데이터 흐름과 서버 애플리케이션 구현", tags: ["Java", "Spring Boot", "JavaScript", "REST API", "SQL"] },
  { icon: Network, name: "System & Network", desc: "서비스를 지탱하는 네트워크와 시스템의 기본기", tags: ["TCP/IP", "HTTP", "DNS", "Linux Server", "Security"] }
];
const principles = [
  { n: "01", title: "Understand the system", desc: "기능 하나보다 서비스 전체의 흐름을 먼저 이해합니다." },
  { n: "02", title: "Design for resilience", desc: "가용성, 확장성, 보안과 비용을 함께 고려합니다." },
  { n: "03", title: "Build · Measure · Improve", desc: "직접 만들고 검증하며 배운 내용을 기록합니다." }
];
const milestones = [
  { date: "NOW", title: "클라우드 아키텍처 설계", desc: "AWS 핵심 서비스의 역할을 이해하고 사용자 규모에 따른 인프라 확장 구조를 설계합니다." },
  { date: "NEXT", title: "배포 자동화와 컨테이너", desc: "Docker 기반 실행 환경과 CI/CD 파이프라인을 직접 구축하며 운영 경험을 넓힙니다." },
  { date: "FUTURE", title: "관측 가능하고 안정적인 운영", desc: "모니터링, 로깅, 장애 대응까지 고려하는 엔지니어링 역량을 갖추는 것이 목표입니다." }
];

function ParticleWorld() {
  let canvas!: HTMLCanvasElement;
  onMount(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / Math.max(canvas.clientHeight, 1), 0.1, 100);
    camera.position.z = 8;
    const world = new THREE.Group();
    scene.add(world);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.42, 2),
      new THREE.MeshStandardMaterial({ color: 0x8d7bff, metalness: 0.72, roughness: 0.22, wireframe: true })
    );
    world.add(core);
    const shell = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.9, 0.012, 220, 8, 2, 5),
      new THREE.MeshBasicMaterial({ color: 0x48e5c2, transparent: true, opacity: 0.72 })
    );
    world.add(shell);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.008, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0xff9d75, transparent: true, opacity: 0.65 })
    );
    ring.rotation.x = 1.08;
    ring.rotation.y = 0.3;
    world.add(ring);
    const count = 1250;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 2.7 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0x9b91ff, size: 0.018, transparent: true, opacity: 0.82 }));
    scene.add(particles);
    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const keyLight = new THREE.PointLight(0x8b7cff, 32, 20);
    keyLight.position.set(3, 3, 5);
    scene.add(keyLight);
    const fillLight = new THREE.PointLight(0x39e4c0, 18, 18);
    fillLight.position.set(-4, -2, 2);
    scene.add(fillLight);

    let pointerX = 0, pointerY = 0, frame = 0;
    const onPointer = (event: PointerEvent) => {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 0.65;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 0.4;
    };
    const resize = () => {
      const width = canvas.clientWidth || 1, height = canvas.clientHeight || 1;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const render = () => {
      frame = requestAnimationFrame(render);
      if (!reduced) {
        world.rotation.y += 0.0017;
        world.rotation.x += 0.0007;
        shell.rotation.z -= 0.0012;
        particles.rotation.y += 0.00018;
        world.rotation.y += (pointerX - world.rotation.y * 0.08) * 0.001;
        world.rotation.x += (pointerY - world.rotation.x * 0.08) * 0.001;
      }
      renderer.render(scene, camera);
    };
    render();
    onCleanup(() => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      particleGeometry.dispose();
      (particles.material as THREE.Material).dispose();
      core.geometry.dispose(); (core.material as THREE.Material).dispose();
      shell.geometry.dispose(); (shell.material as THREE.Material).dispose();
      ring.geometry.dispose(); (ring.material as THREE.Material).dispose();
      renderer.dispose();
    });
  });
  return <canvas class="particle-world" ref={canvas} aria-hidden="true" />;
}

export default function App() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  const [active, setActive] = createSignal("about");
  const [year] = createSignal(new Date().getFullYear());
  const closeMenu = () => setMenuOpen(false);
  onMount(() => {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.id && navItems.some(([id]) => id === entry.target.id)) setActive(entry.target.id);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal, section[id]").forEach(el => revealObserver.observe(el));
    onCleanup(() => revealObserver.disconnect());
  });

  return <>
    <a class="skip-link" href="#main">본문 바로가기</a>
    <div class="ambient ambient-one" aria-hidden="true" /><div class="ambient ambient-two" aria-hidden="true" />
    <header class="site-header">
      <nav class="shell nav" aria-label="주요 메뉴">
        <a class="brand" href="#top" onClick={closeMenu}><span class="brand-symbol">G<span>.</span></span><span>GIBEOM<span class="brand-muted"> / PORTFOLIO</span></span></a>
        <button class="menu-toggle" type="button" aria-label={menuOpen() ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen()} onClick={() => setMenuOpen(v => !v)}>{menuOpen() ? <X size={21}/> : <Menu size={21}/>}</button>
        <div class={["nav-links", { "is-open": menuOpen() }]}>
          <For each={navItems}>{item => <a class={active() === item[0] ? "active" : ""} href={`#${item[0]}`} onClick={closeMenu}>{item[1]}</a>}</For>
          <a class="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
        </div>
      </nav>
    </header>
    <main id="main">
      <section class="hero" id="top">
        <ParticleWorld />
        <div class="hero-gridlines" aria-hidden="true" />
        <div class="shell hero-inner">
          <div class="hero-copy">
            <div class="availability"><span class="pulse-dot"/> CLOUD · DEVOPS · INFRASTRUCTURE</div>
            <p class="hero-overline">HELLO, WORLD. I'M GIBEOM KIM</p>
            <h1>복잡한 기술을 연결해<br/><span class="gradient-text">안정적인 흐름</span>을 만듭니다<span class="hero-period">.</span></h1>
            <p class="hero-description">서비스가 사용자에게 도달하기까지. 네트워크, 서버, 클라우드와 자동화가 연결되는 전체 과정을 이해하고 더 나은 인프라를 설계하는 엔지니어를 목표로 성장하고 있습니다.</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#projects">프로젝트 탐색 <ArrowUpRight size={17}/></a>
              <a class="button button-ghost" href="https://github.com/gimgibum21im" target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub</a>
            </div>
            <div class="hero-meta"><span><i/> BASED IN KOREA</span><span>OPEN TO LEARNING & COLLABORATION</span></div>
          </div>
          <div class="hero-visual">
            <div class="visual-label label-top"><span class="label-dot"/> SYSTEM ONLINE <span>01 / 04</span></div>
            <div class="orbit orbit-a"/><div class="orbit orbit-b"/><div class="orbit orbit-c"/>
            <div class="visual-core"><div class="core-inner"><span>GK</span><small>ENGINEERING<br/>MINDSET</small></div></div>
            <div class="float-chip chip-cloud"><Cloud size={16}/> CLOUD</div>
            <div class="float-chip chip-code"><Code2 size={16}/> CODE</div>
            <div class="float-chip chip-infra"><Network size={16}/> INFRA</div>
            <div class="visual-label label-bottom">BUILDING THE FOUNDATION <Sparkles size={14}/></div>
          </div>
        </div>
        <a class="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
        <div class="hero-index">01 — 05</div>
      </section>

      <section class="section about-section" id="about">
        <div class="shell">
          <div class="section-top reveal"><span class="section-index">01 / ABOUT ME</span><span class="section-caption">A LITTLE INTRODUCTION</span></div>
          <div class="about-layout">
            <div class="section-heading reveal"><p class="eyebrow">WHO I AM</p><h2>기술 그 자체보다<br/>기술이 만드는 <span class="gradient-text">가치</span>에<br/>집중합니다.</h2></div>
            <div class="about-content reveal"><p class="lead-copy">안녕하세요, <strong>김기범</strong>입니다.</p><p>애플리케이션이 사용자에게 도달하기까지의 여정에 관심이 많습니다. 코드가 실행되는 서버부터 트래픽을 전달하는 네트워크, 서비스를 지탱하는 클라우드 인프라와 배포 자동화까지 — 각각의 기술이 어떤 역할을 하고 어떻게 연결되는지 탐구합니다.</p><p>아직 배워가는 단계이기에 모르는 것을 명확히 정의하고, 직접 구성하고, 기록하며 개선하는 과정을 중요하게 생각합니다.</p><div class="signature">Curious by nature. <span>Engineer by practice.</span></div></div>
          </div>
          <div class="principle-grid">
            <For each={principles}>{p=><article class="principle-card reveal"><span class="principle-number">{p.n}</span><h3>{p.title}</h3><p>{p.desc}</p><ArrowUpRight class="principle-arrow" size={18}/></article>}</For>
          </div>
        </div>
      </section>

      <section class="section stack-section" id="stack">
        <div class="shell">
          <div class="section-top reveal"><span class="section-index">02 / TECH STACK</span><span class="section-caption">TOOLS I EXPLORE & BUILD WITH</span></div>
          <div class="section-heading reveal"><p class="eyebrow">MY TOOLBOX</p><h2>기반을 만드는 <span class="gradient-text">기술들.</span></h2><p class="heading-description">학습하고 프로젝트에 적용해 보는 기술을 중심으로 정리했습니다. 숙련도를 과장하기보다 경험 범위를 투명하게 보여줍니다.</p></div>
          <div class="stack-grid"><For each={skillGroups}>{(skill, i)=><article class="stack-card reveal"><div class="stack-card-head"><div class="stack-icon"><skill.icon size={22}/></div><span class="stack-count">0{i()+1}</span></div><h3>{skill.name}</h3><p>{skill.desc}</p><div class="tag-list"><For each={skill.tags}>{tag=><span class="tech-tag">{tag}</span>}</For></div><div class="card-glow"/></article>}</For></div>
          <div class="stack-footnote"><span class="pulse-dot"/> ALWAYS LEARNING, ALWAYS BUILDING</div>
        </div>
      </section>

      <section class="section projects-section" id="projects">
        <div class="shell">
          <div class="section-top reveal"><span class="section-index">03 / SELECTED WORK</span><span class="section-caption">THOUGHTS TURNED INTO SYSTEMS</span></div>
          <div class="project-heading reveal"><div class="section-heading"><p class="eyebrow">FEATURED PROJECT</p><h2>설계에서 시작해<br/><span class="gradient-text">시스템으로.</span></h2></div><p class="heading-description">문제와 요구사항을 구조로 바꾸고, 확장 가능한 설계로 구체화한 작업을 소개합니다.</p></div>
          <article class="featured-project reveal">
            <div class="project-art">
              <div class="art-topline"><span>ARCHITECTURE / 2026</span><span>CASE STUDY — 001</span></div>
              <div class="architecture-art">
                <div class="arch-node node-user"><span>USER</span><Network size={20}/></div><div class="arch-line line-one"/><div class="arch-node node-edge"><span>EDGE</span><Layers3 size={21}/></div><div class="arch-line line-two"/><div class="arch-node node-app"><span>COMPUTE</span><Server size={22}/></div><div class="arch-line line-three"/><div class="arch-node node-data"><span>DATA</span><Database size={22}/></div>
                <div class="art-orbit art-orbit-one"/><div class="art-orbit art-orbit-two"/>
              </div>
              <div class="art-bottomline"><span>HIGH AVAILABILITY</span><span>SCALABLE BY DESIGN</span><span>SEOUL · ap-northeast-2</span></div>
            </div>
            <div class="project-info"><div class="project-type"><span class="type-dot"/> AWS · CLOUD ARCHITECTURE</div><h3>쇼핑몰 주문 웹 서비스<br/>아키텍처 설계</h3><p>사용자 규모에 따라 인프라를 단계적으로 확장하는 AWS 아키텍처 설계 프로젝트입니다. 다중 AZ, 데이터베이스 고가용성, 캐싱, 자동 확장과 비동기 처리까지 서비스 성장에 필요한 구조를 문서와 다이어그램으로 정리했습니다.</p><div class="project-tags"><span>AWS</span><span>ALB / EC2</span><span>RDS Multi-AZ</span><span>ElastiCache</span><span>SQS · Lambda</span></div><a class="project-visit" href="https://github.com/gimgibum21im/261207_arch" target="_blank" rel="noopener noreferrer">프로젝트 자세히 보기 <ArrowUpRight size={18}/></a></div>
          </article>
          <div class="project-note reveal"><Sparkles size={17}/><span>More experiments are on the way. 새로운 프로젝트를 계속 추가하고 있습니다.</span></div>
        </div>
      </section>

      <section class="section journey-section" id="journey">
        <div class="shell">
          <div class="section-top reveal"><span class="section-index">04 / THE JOURNEY</span><span class="section-caption">PROGRESS OVER PERFECTION</span></div>
          <div class="journey-layout"><div class="section-heading reveal"><p class="eyebrow">WHAT'S NEXT</p><h2>성장은 하나의<br/><span class="gradient-text">방향</span>이 아니라<br/>계속되는 과정.</h2><p class="heading-description">작은 실습을 실제 결과물로 연결하고, 배운 내용을 다음 단계의 기반으로 만듭니다.</p></div>
          <div class="milestone-list"><For each={milestones}>{(m,i)=><article class="milestone reveal"><div class="milestone-marker"><span>{String(i()+1).padStart(2,"0")}</span></div><div class="milestone-content"><span class="milestone-date">{m.date}</span><h3>{m.title}</h3><p>{m.desc}</p></div><ArrowUpRight class="milestone-arrow" size={18}/></article>}</For></div></div>
        </div>
      </section>

      <section class="contact-section" id="contact">
        <div class="contact-gridlines" aria-hidden="true"/>
        <div class="shell contact-inner reveal"><p class="eyebrow">05 / GET IN TOUCH</p><h2>좋은 시스템은<br/><span class="gradient-text">좋은 질문</span>에서 시작됩니다.</h2><p>함께 배우고, 만들고, 더 나은 방법을 고민할 기회를 기다립니다.</p><div class="contact-actions"><a class="button button-primary" href="https://github.com/gimgibum21im" target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub에서 만나기 <ArrowUpRight size={16}/></a><a class="contact-text-link" href="https://github.com/gimgibum21im?tab=repositories" target="_blank" rel="noopener noreferrer">Explore my work <ArrowRight size={16}/></a></div><div class="contact-orb"><div/></div></div>
      </section>
    </main>
    <footer class="site-footer"><div class="shell footer-main"><a class="brand" href="#top"><span class="brand-symbol">G<span>.</span></span><span>GIBEOM<span class="brand-muted"> / PORTFOLIO</span></span></a><span class="footer-note">DESIGNED & BUILT WITH CURIOSITY.</span><a href="https://github.com/gimgibum21im" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={19}/></a></div><div class="shell footer-bottom"><span>© {year()} GIBEOM KIM. ALL RIGHTS RESERVED.</span><span>KEEP BUILDING. KEEP EXPLORING.</span></div></footer>
  </>;
}
