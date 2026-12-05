import { useState, useEffect } from "react";

const LINKS = {
  github: "https://github.com/DenisSurelo",   
  telegram: "https://t.me/cjjcqk",    
  email: "denisgod2011@gmail.com",    
};


const PROJECT_LINKS = [
  "https://divenokpotap.github.io/InvestIQproj/", 
  "https://weather-app-gold-nu-47.vercel.app/",     
  "https://ice-creame-react2-44qd.vercel.app",       
];


const TEXTS = {
  ua: {
    nav: ["Про мене", "Проєкти", "Навички", "Послуги", "Контакти"],
    contact: "Зв’язатись",
    available: "Відкритий до нових проєктів",
    hi: "Привіт, я",
    name: "Денис",
    role: "Фронтенд-розробник",
    intro: "Створюю сучасні, швидкі та адаптивні сайти і вебзастосунки.",
    viewProjects: "Мої проєкти",
    aboutBtn: "Про мене",
    projectsTitle: "Мої проєкти",
    viewAll: "Усі проєкти",
    projects: [
      { t: "Облік доходів і витрат", d: "Відстежуйте доходи й витрати за допомогою зручних графіків" },
      { t: "Прогноз погоди", d: "Дізнайтесь погоду будь-де" },
      { t: "Морозиво", d: "Сайт для компанії з виробництва морозива" },
    ],
    aboutTitle: "Про мене",
    about1: "Я захоплений фронтенд-розробник, який створює чисті, сучасні та зручні сайти.",
    about2: "Люблю перетворювати ідеї на реальні продукти.",
    skillsTitle: "Мої навички",
    servicesTitle: "Послуги",
    services: [
      { t: "Розробка сайтів", d: "Сучасні та адаптивні сайти" },
      { t: "Розробка вебзастосунків", d: "Масштабовані та ефективні рішення" },
      { t: "Підтримка сайтів", d: "Оновлення та покращення" },
    ],
    ctaTitle: "Давайте працювати разом!",
    ctaText: "Маєте проєкт на увазі? Сміливо пишіть мені.",
    ctaBtn: "Написати",
  },
  en: {
    nav: ["About", "Projects", "Skills", "Services", "Contact"],
    contact: "Contact me",
    available: "Available for new projects",
    hi: "Hi, I’m",
    name: "Denys",
    role: "Frontend Developer",
    intro: "I build modern, fast and responsive websites and web applications.",
    viewProjects: "View my projects",
    aboutBtn: "About me",
    projectsTitle: "My projects",
    viewAll: "View all projects",
    projects: [
      { t: "Income & Expense Tracker", d: "Track your income and expenses with beautiful charts" },
      { t: "Weather Forecast", d: "Check the weather anywhere" },
      { t: "Ice Cream", d: "A website for an ice cream company" },
    ],
    aboutTitle: "About me",
    about1: "I’m a passionate frontend developer with a focus on creating clean, modern and user-friendly websites.",
    about2: "I love turning ideas into real products.",
    skillsTitle: "My skills",
    servicesTitle: "Services",
    services: [
      { t: "Website Development", d: "Modern and responsive websites" },
      { t: "Web Application Development", d: "Scalable and efficient solutions" },
      { t: "Website Support", d: "Updates and improvements" },
    ],
    ctaTitle: "Let’s work together!",
    ctaText: "Have a project in mind? Feel free to contact me.",
    ctaBtn: "Get in touch",
  },
};

const Icon = ({ children, size = 22, sw = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
const Arrow = ({ size = 16 }) => <Icon size={size}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
const Github = () => (
  <Icon><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></Icon>
);
const Telegram = () => <Icon><path d="M22 3 2 11l7 2.5L11 21l3-5 5 4z" /><path d="M9 13.5 22 3" /></Icon>;
const Mail = () => <Icon><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>;
const Monitor = () => <Icon size={34} sw={1.6}><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></Icon>;
const Gear = () => <Icon size={34} sw={1.6}><circle cx="12" cy="12" r="3" /><circle cx="12" cy="12" r="7.5" strokeDasharray="3.4 3" strokeWidth="3.2" /><circle cx="12" cy="12" r="6" /></Icon>;
const Wrench = () => <Icon size={34} sw={1.6}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></Icon>;


const SKILLS = [
  <svg key="react" viewBox="-14 -14 28 28" width="44" fill="none" stroke="#00b8e6" strokeWidth="1.2">
    <ellipse rx="11" ry="4.3" /><ellipse rx="11" ry="4.3" transform="rotate(60)" /><ellipse rx="11" ry="4.3" transform="rotate(120)" />
    <circle r="2" fill="#00b8e6" stroke="none" />
  </svg>,
  <svg key="js" viewBox="0 0 40 40" width="44"><rect x="2" y="2" width="36" height="36" rx="4" fill="#f7df1e" />
    <text x="20" y="30" textAnchor="middle" fontSize="19" fontWeight="800" fill="#222" fontFamily="Arial">JS</text></svg>,
  <svg key="ts" viewBox="0 0 40 40" width="44"><rect x="2" y="2" width="36" height="36" rx="4" fill="#2f74c0" />
    <text x="20" y="30" textAnchor="middle" fontSize="19" fontWeight="800" fill="#fff" fontFamily="Arial">TS</text></svg>,
  <svg key="html" viewBox="0 0 40 40" width="44"><path d="M5 3h30l-2.7 30L20 37 7.7 33z" fill="#e44d26" /><path d="M20 34.5l10-2.8L32.4 5H20z" fill="#f16529" />
    <text x="20" y="26" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" fontFamily="Arial">5</text></svg>,
  <svg key="css" viewBox="0 0 40 40" width="44"><path d="M5 3h30l-2.7 30L20 37 7.7 33z" fill="#264de4" /><path d="M20 34.5l10-2.8L32.4 5H20z" fill="#2965f1" />
    <text x="20" y="26" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff" fontFamily="Arial">3</text></svg>,
  <svg key="node" viewBox="0 0 40 40" width="44"><polygon points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5" fill="none" stroke="#3c873a" strokeWidth="2.6" />
    <text x="20" y="25" textAnchor="middle" fontSize="12" fontWeight="800" fill="#3c873a" fontFamily="Arial">JS</text></svg>,
];


export default function App() {

  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") || "ua"; } catch { return "ua"; }
  });
  const t = TEXTS[lang];

  useEffect(() => {
    document.documentElement.lang = lang === "ua" ? "uk" : "en";
    try { localStorage.setItem("lang", lang); } catch {  }
  }, [lang]);
  return (
    <>
      <style>{CSS}</style>
      <div className="page">

       
        <header className="header">
          <div className="logo">D<span>/</span></div>
          <nav className="nav">
            <a href="#about">{t.nav[0]}</a>
            <a href="#projects">{t.nav[1]}</a>
            <a href="#skills">{t.nav[2]}</a>
            <a href="#services">{t.nav[3]}</a>
            <a href="#contact">{t.nav[4]}</a>
          </nav>
          <div className="header-right">
            <div className="lang">
              <button className={lang === "ua" ? "on" : ""} onClick={() => setLang("ua")}>UA</button>
              <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
            </div>
            <a className="btn primary small" href="#contact">{t.contact} <Arrow size={14} /></a>
          </div>
        </header>

     
        <section className="hero">
          <div className="hero-text">
            <span className="badge"><i />{t.available}</span>
            <h1>{t.hi} <span className="accent">{t.name}</span></h1>
            <h2>{t.role}</h2>
            <p>{t.intro}</p>
            <div className="row">
              <a className="btn primary" href="#projects">{t.viewProjects} <Arrow /></a>
              <a className="btn outline" href="#about">{t.aboutBtn}</a>
            </div>
          </div>
          <div className="hero-visual">
            <img className="hero-img" src={IMAGES.laptop} alt="" />
          </div>
        </section>

      
        <section id="projects" className="block">
          <div className="title-row">
            <h2 className="title"><i />{t.projectsTitle}</h2>
            {/* 👇 «Усі проєкти» ведёт на твой GitHub */}
            <a className="more" href={LINKS.github} target="_blank" rel="noreferrer">{t.viewAll} <Arrow /></a>
          </div>
          <div className="grid3">
            {t.projects.map((p, i) => (
              <a key={i} className="card project" href={PROJECT_LINKS[i]} target="_blank" rel="noreferrer">
                <div className="preview"><img src={IMAGES.projects[i]} alt={p.t} /></div>
                <div className="project-info">
                  <div><h3>{p.t}</h3><p>{p.d}</p></div>
                  <span className="circle"><Arrow /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

   
        <section id="about" className="about">
          <div className="photo">
            <img src={IMAGES.about} alt="" />
          </div>
          <div className="about-text">
            <h2 className="title"><i />{t.aboutTitle}</h2>
            <p>{t.about1}</p>
            <p>{t.about2}</p>
          </div>
          <div id="skills" className="skills">
            <h2 className="title"><i />{t.skillsTitle}</h2>
            <div className="skills-grid">
              {SKILLS.map((icon, i) => <div key={i} className="skill">{icon}</div>)}
            </div>
          </div>
        </section>


        <section id="services" className="block">
          <h2 className="title"><i />{t.servicesTitle}</h2>
          <div className="grid3">
            {[<Monitor />, <Gear />, <Wrench />].map((icon, i) => (
              <div key={i} className="card service">
                <div className="service-icon">{icon}</div>
                <h3>{t.services[i].t}</h3>
                <p>{t.services[i].d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="cta">
        <svg className="arcs" viewBox="0 0 600 300" fill="none" stroke="#5b3fe0" strokeOpacity=".6">
            <circle cx="520" cy="330" r="260" /><circle cx="440" cy="360" r="230" />
          </svg>
          <img className="cta-img" src={IMAGES.cta} alt="" />
          <div className="cta-content">
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaText}</p>
            <div className="row">
           
              <a className="btn primary" href={LINKS.email}>{t.ctaBtn} <Arrow /></a>
             
              <a className="round" href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
             
              <a className="round" href={LINKS.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Telegram /></a>
             
              <a className="round" href={LINKS.email} aria-label="Email"><Mail /></a>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}


const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap");
:root{--main:#4b2fe0;--text:#15123a;--gray:#5d5b7a;--bg:#f8f7ff;--card:#f1efff;--line:#e2dff5;--dark:#17143a}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:"Inter",system-ui,sans-serif;background:var(--bg);color:var(--text);overflow-x:hidden}
a{color:inherit;text-decoration:none}
.page{max-width:1100px;margin:0 auto;padding:0 24px 50px}
.row{display:flex;gap:14px;flex-wrap:wrap;align-items:center}

/* кнопки */
.btn{display:inline-flex;align-items:center;gap:8px;padding:15px 28px;border-radius:30px;font-size:15px;font-weight:500;transition:.2s}
.btn.small{padding:11px 20px;font-size:14px}
.primary{background:var(--main);color:#fff;box-shadow:0 8px 20px rgba(75,47,224,.28)}
.primary:hover{background:#3a20c4}
.outline{border:1px solid #c9c4ee}
.outline:hover{background:var(--card)}

/* шапка */
.header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:22px 0}
.logo{font-size:32px;font-weight:800;color:var(--main);letter-spacing:-2px}
.logo span{color:#8c70f5}
.nav{display:flex;gap:36px;font-size:15px;font-weight:500}
.nav a:hover{color:var(--main)}
.header-right{display:flex;align-items:center;gap:12px}
.lang{display:flex;background:var(--card);border-radius:20px;padding:3px}
.lang button{border:0;background:none;padding:6px 12px;border-radius:16px;cursor:pointer;font:600 13px Inter,sans-serif;color:var(--gray)}
.lang button.on{background:var(--main);color:#fff}

/* главный экран */
.hero{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:30px 0 60px}
.hero-text{flex:1;min-width:0}
.badge{display:inline-flex;align-items:center;gap:8px;font-size:13px;padding:7px 14px;border:1px solid var(--line);border-radius:20px;background:#fff;margin-bottom:26px}
.badge i{width:8px;height:8px;background:#3ec663;border-radius:50%}
.hero h1{font-size:60px;line-height:1.05;font-weight:800;letter-spacing:-2px}
.accent{color:var(--main)}
.hero h2{font-size:36px;font-weight:700;margin:8px 0 22px;letter-spacing:-1px}
.hero p{font-size:19px;color:var(--gray);max-width:360px;margin-bottom:30px;line-height:1.5}
.hero-visual{flex:1;min-width:0;display:flex;justify-content:flex-end}
.hero-img{width:100%;max-width:520px;height:auto;display:block}

/* заголовки */
.block{margin-bottom:64px}
.title{display:flex;align-items:center;gap:16px;font-size:32px;font-weight:700;letter-spacing:-1px;margin-bottom:24px}
title i{width:34px;height:2px;background:var(--main);flex-shrink:0}
.title-row{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px}
.more{display:inline-flex;align-items:center;gap:8px;color:var(--main);font-size:15px;font-weight:500;margin-top:12px}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.card{background:#fff;border:1px solid var(--line);border-radius:20px;box-shadow:0 10px 30px rgba(75,47,224,.06)}

/* проекты */
.project{display:block;overflow:hidden;transition:.25s}
.project:hover{transform:translateY(-4px);box-shadow:0 16px 36px rgba(75,47,224,.14)}
.preview{height:126px;overflow:hidden;position:relative}
.project-info{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:16px 18px 18px}
.project h3{font-size:17px;font-weight:600;margin-bottom:5px}
.project p{font-size:12.5px;color:var(--gray);line-height:1.4}
.circle{flex-shrink:0;width:38px;height:38px;border:1px solid var(--line);border-radius:50%;display:grid;place-items:center}
.preview img{width:100%;height:100%;object-fit:cover;display:block}

/* про мене */
.about{display:grid;grid-template-columns:1fr 1.15fr .95fr;gap:36px;align-items:center;margin-bottom:64px}
.photo{aspect-ratio:1/.78;border-radius:34px 34px 60px 34px;overflow:hidden;box-shadow:-24px 24px 0 -2px #e7e1ff}
.photo img{width:100%;height:100%;object-fit:cover;display:block}
.about-text{padding-right:30px;border-right:1px solid var(--line)}
.about-text p{color:var(--gray);font-size:17px;line-height:1.6;margin-bottom:18px}
.skills-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.skill{aspect-ratio:1;background:#fff;border:1px solid var(--line);border-radius:16px;display:grid;place-items:center;box-shadow:0 8px 20px rgba(75,47,224,.07)}

/* послуги */
.service{padding:22px 24px;background:var(--card);box-shadow:none;border:0}
.service-icon{color:var(--main);margin-bottom:12px}
.service h3{font-size:18px;font-weight:600;margin-bottom:4px}
.service p{color:var(--gray);font-size:15px}

/* контакты */
.cta{position:relative;overflow:hidden;background:var(--dark);color:#fff;border-radius:34px;padding:50px 54px}
.cta-content{position:relative;z-index:2}
.cta h2{font-size:38px;font-weight:700;letter-spacing:-1px;margin-bottom:10px}
.cta p{color:#8f8bc4;font-size:17px;margin-bottom:28px}
.arcs{position:absolute;right:0;top:0;width:70%;height:100%}
.cta-img{position:absolute;right:0;bottom:0;height:100%;width:auto;z-index:1}
.round{width:50px;height:50px;border-radius:50%;background:#2a2656;display:grid;place-items:center;transition:.2s}
.round:hover{background:var(--main)}

/* планшет */
@media(max-width:900px){
  .nav{display:none}
  .hero{flex-direction:column;align-items:flex-start;padding-bottom:40px}
  .hero-visual{width:100%;justify-content:center}
  .grid3{grid-template-columns:1fr}
  .about{grid-template-columns:1fr;gap:28px}
  .about-text{border:0;padding:0}
  .photo{box-shadow:none}
}
/* телефон */
@media(max-width:520px){
  .page{padding:0 16px 30px}
  .hero h1{font-size:42px}
  .hero h2{font-size:27px}
  .title{font-size:26px}
  .header-right .btn{display:none}
  .cta-img{opacity:.5}
  .cta{padding:34px 24px}
  .cta h2{font-size:28px}
}
`;


const IMAGES = {
  laptop: "/leptop.jpg",
  projects: [
    "/invest.png",
    "/weather.png",
    "/iceCream.png",
  ],
  about: "/загружено (12).jpg",
  cta: "/images/cta.jpg",
};
