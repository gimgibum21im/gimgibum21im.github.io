import { createSignal, For } from "solid-js";

const skills = [
  { icon: "☁", title: "Cloud & AWS", desc: "클라우드 인프라 구성 요소와 고가용성·확장성 중심의 아키텍처를 학습합니다.", tags: ["EC2","ALB","RDS","S3","CloudFront","VPC"] },
  { icon: "⌘", title: "DevOps & Infra", desc: "배포와 운영 자동화에 필요한 기반 기술을 익히고 있습니다.", tags: ["Linux","Docker","Git","CI/CD","Networking"] },
  { icon: "{ }", title: "Backend & Development", desc: "웹 애플리케이션의 요청·응답과 서버 측 동작을 이해하고 구현합니다.", tags: ["Java","Spring Boot","JavaScript","REST API","SQL"] }
];
const values = [
  ["01","기본기부터 정확하게","네트워크, Linux, 서버와 데이터 흐름을 이해합니다."],
  ["02","구조를 먼저 생각하기","확장성, 가용성, 보안과 비용을 함께 고려합니다."],
  ["03","기록하고 개선하기","설계와 시행착오를 문서화해 다음 작업의 기반으로 만듭니다."]
];

export default function App() {
  const [menuOpen,setMenuOpen] = createSignal(false);
  const closeMenu=()=>setMenuOpen(false);
  const year=new Date().getFullYear();
  return <>
    <a class="skip-link" href="#main">본문 바로가기</a>
    <header class="site-header"><nav class="shell nav" aria-label="주요 메뉴">
      <a class="brand" href="#top" onClick={closeMenu}><span class="brand-mark" aria-hidden="true">K</span>GIBEOM.K</a>
      <button class="menu-toggle" type="button" aria-label={menuOpen()?"메뉴 닫기":"메뉴 열기"} aria-expanded={menuOpen()} aria-controls="primary-links" onClick={()=>setMenuOpen(v=>!v)}>{menuOpen()?"×":"☰"}</button>
      <div id="primary-links" classList={{"nav-links":true,"is-open":menuOpen()}}>
        <a href="#about" onClick={closeMenu}>소개</a><a href="#skills" onClick={closeMenu}>기술</a><a href="#projects" onClick={closeMenu}>프로젝트</a><a href="#contact" onClick={closeMenu}>연락</a>
      </div>
    </nav></header>
    <main id="main">
      <section class="hero shell" id="top" aria-labelledby="hero-title">
        <span class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> CLOUD · DEVOPS · INFRASTRUCTURE</span>
        <div class="hero-grid"><div>
          <h1 id="hero-title">서비스가 안정적으로<br/>돌아가는 <span class="accent">기반</span>을<br/>만드는 엔지니어</h1>
          <p class="hero-copy">안녕하세요, 김기범입니다. AWS 클라우드 엔지니어와 DevOps·인프라 엔지니어를 목표로 공부하고 경험을 쌓고 있는 주니어 개발자입니다. 코드를 작성하는 것을 넘어, 서비스가 배포되고 운영되는 전체 흐름을 이해하는 데 관심이 있습니다.</p>
          <div class="actions"><a class="button button-primary" href="#projects">프로젝트 보기 <span aria-hidden="true">↗</span></a><a class="button button-secondary" href="https://github.com/gimgibum21im" target="_blank" rel="noopener noreferrer">GitHub 방문 <span aria-hidden="true">↗</span></a></div>
        </div><aside class="profile-card" aria-label="프로필 요약">
          <div class="profile-top"><div class="avatar" aria-hidden="true">GK</div><div><p class="profile-name">김기범</p><p class="profile-role">Aspiring Cloud / DevOps Engineer</p></div></div>
          <div class="profile-divider"></div><div class="profile-row"><span>관심 분야</span><strong>AWS · DevOps</strong></div><div class="profile-row"><span>함께 다루는 영역</span><strong>Backend · Linux</strong></div><div class="profile-row"><span>현재 단계</span><strong>주니어 개발자</strong></div><div class="profile-divider"></div><p class="profile-note">작게 만들고, 기록하고, 개선합니다.</p>
        </aside></div>
      </section>
      <section class="section" id="about" aria-labelledby="about-title"><div class="shell">
        <div class="section-head"><div><p class="section-kicker">01 / About</p><h2 id="about-title">기술을 연결해<br/>서비스의 흐름을 이해합니다.</h2></div><p>아직 배워가는 단계인 만큼, 모르는 것을 명확히 정의하고 직접 구성해 보며 기본기를 단단하게 다지는 것을 중요하게 생각합니다.</p></div>
        <div class="about-grid"><article class="surface"><h3>제가 지향하는 엔지니어링</h3><p>애플리케이션이 사용자에게 도달하기까지의 과정을 이해하고 싶습니다. 네트워크와 서버, 클라우드 리소스, 배포 자동화와 모니터링이 어떻게 맞물리는지 학습하며 운영 관점에서 더 나은 구조를 고민합니다.</p><p>설계한 내용은 문서와 다이어그램으로 정리하고, 실제 구현과 비교하며 개선점을 찾아가는 방식으로 성장하고 있습니다.</p></article>
        <div class="surface principles" aria-label="업무 및 학습 원칙"><For each={values}>{v=><div class="principle"><span class="principle-icon" aria-hidden="true">{v[0]}</span><div><strong>{v[1]}</strong><p>{v[2]}</p></div></div>}</For></div></div>
      </div></section>
      <section class="section" id="skills" aria-labelledby="skills-title"><div class="shell">
        <div class="section-head"><div><p class="section-kicker">02 / Skills</p><h2 id="skills-title">관심 기술과 학습 영역</h2></div><p>현재 학습하고 프로젝트에 적용해 보는 기술을 중심으로 정리했습니다. 숙련도를 과장하기보다 경험 범위를 투명하게 보여줍니다.</p></div>
        <div class="skill-grid"><For each={skills}>{s=><article class="skill-card"><span class="skill-symbol" aria-hidden="true">{s.icon}</span><h3>{s.title}</h3><p>{s.desc}</p><div class="tag-list"><For each={s.tags}>{tag=><span class="tag">{tag}</span>}</For></div></article>}</For></div>
      </div></section>
      <section class="section" id="projects" aria-labelledby="projects-title"><div class="shell">
        <div class="section-head"><div><p class="section-kicker">03 / Projects</p><h2 id="projects-title">설계하고, 정리하고, 검증합니다.</h2></div><p>현재 확인 가능한 작업물을 먼저 소개합니다. 앞으로 실습과 구현 결과를 계속 추가할 예정입니다.</p></div>
        <article class="project-card"><div><span class="project-label">AWS · Architecture Design</span><h3>쇼핑몰 주문 웹 서비스 아키텍처 설계</h3>
          <p>서울 리전을 기준으로 사용자 규모별 인프라 확장 단계를 설계한 프로젝트입니다. ALB와 EC2 다중 AZ 구성부터 RDS Multi-AZ, 읽기 복제본, CloudFront·S3, ElastiCache, Auto Scaling, SQS와 Lambda를 활용하는 구조까지 확장 시나리오를 문서와 다이어그램으로 정리했습니다.</p>
          <div class="tag-list"><span class="tag">AWS</span><span class="tag">High Availability</span><span class="tag">Scalability</span><span class="tag">Mermaid</span><span class="tag">draw.io</span></div>
          <details class="project-details"><summary>프로젝트에서 다룬 설계 보기</summary><p>초기 단일 구성에서 다중 가용 영역, 읽기 부하 분산, 캐시, 자동 확장, 비동기 후처리로 이어지는 단계별 확장 전략을 정리했습니다. 각 단계의 병목과 장애 범위, 비용 및 운영 복잡도도 함께 비교했습니다.</p></details>
          <a class="project-link" href="https://github.com/gimgibum21im/261207_arch" target="_blank" rel="noopener noreferrer">GitHub에서 설계 보기 <span aria-hidden="true">↗</span></a>
        </div><div class="project-mark" aria-hidden="true">AWS</div></article>
      </div></section>
      <section class="section" id="journey" aria-labelledby="journey-title"><div class="shell">
        <div class="section-head"><div><p class="section-kicker">04 / Growth</p><h2 id="journey-title">성장하는 과정</h2></div><p>경험을 쌓아 가는 초기 단계입니다. 학습한 내용을 작은 프로젝트로 연결하고, 결과를 꾸준히 공개하겠습니다.</p></div>
        <div class="surface"><div class="timeline"><time>현재</time><div><h3>클라우드·인프라 역량 확장</h3><p>AWS 서비스의 역할과 아키텍처 설계 원칙을 익히고, 서버 개발 경험을 인프라 관점으로 확장하고 있습니다.</p></div></div>
        <div class="timeline"><time>다음 목표</time><div><h3>직접 구축하고 자동화하기</h3><p>클라우드 환경 배포, 컨테이너 기반 실행, CI/CD와 모니터링을 직접 구성해 운영 경험을 쌓는 것이 목표입니다.</p></div></div></div>
      </div></section>
      <section class="section" id="contact" aria-labelledby="contact-title"><div class="shell"><div class="contact-panel">
        <div><p class="section-kicker contact-kicker">05 / Contact</p><h2 id="contact-title">함께 배우고 성장하겠습니다.</h2><p>프로젝트와 학습 기록은 GitHub에 정리하고 있습니다. 코드와 설계 과정을 편하게 살펴봐 주세요.</p></div>
        <a class="button" href="https://github.com/gimgibum21im" target="_blank" rel="noopener noreferrer">GitHub 프로필 <span aria-hidden="true">↗</span></a>
      </div></div></section>
    </main>
    <footer><div class="shell footer-inner"><span>© {year} 김기범. Built with care.</span><span>Designed for clarity, accessibility, and the web.</span></div></footer>
  </>;
}
