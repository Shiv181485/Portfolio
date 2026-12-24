import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Code2, BrainCircuit, Database, Workflow, Terminal, ExternalLink, FileText, Menu, X, Sparkles, BriefcaseBusiness, GraduationCap, CheckCircle2, Download, Globe, Cpu, Layers3, BarChart3 } from 'lucide-react'
import profileImage from '../shivam.jpeg'

const GITHUB='https://github.com/Shiv181485'
const LINKEDIN='https://linkedin.com/in/shivam-ghate-570438434'
const projects=[
 {n:'01',name:'E-Commerce Revenue Intelligence',type:'BUSINESS INTELLIGENCE · FINAL YEAR PROJECT',desc:'An interactive analytics platform for understanding revenue, sales performance, customer behaviour and marketing effectiveness.',tags:['Python','Streamlit','Plotly','Pandas','SQL','Scikit-learn'],url:'https://ecommerce-growth-engines.streamlit.app/',repo:'https://github.com/Shiv181485/ecommerce-growth-engine',features:['Revenue and profit intelligence','RFM customer segmentation','Marketing funnel analysis','Product, refund and retention insights'],tone:'mint',symbol:'↗'},
 {n:'02',name:'FinElite — Credit Card Analysis',type:'FINANCIAL ANALYTICS · INDUSTRY CONTRIBUTION',desc:'A financial analytics application that transforms customer credit-card data into useful risk indicators and interactive insights.',tags:['Python','Pandas','NumPy','SQL','Streamlit'],features:['Data cleaning and exploratory analysis','Customer-level risk indicators','Risk scores and risk categories','Interactive analytical dashboard'],tone:'blue',symbol:'◈'},
 {n:'03',name:'Pulse — Spotify Music Intelligence',type:'DATA APP · RECOMMENDATION SYSTEM',desc:'A music intelligence studio for exploring catalogue data, analysing audio characteristics and discovering recommendations.',tags:['Python','Streamlit','Spotify API','Pandas','Plotly'],url:'https://spotify-11-kngvtbsphtbltzkxq6iyd8.streamlit.app/',repo:'https://github.com/Shiv181485/spotify-1.1',features:['Music catalogue exploration','Audio feature visualisation','Content-based recommendations','CSV, Excel and Parquet support'],tone:'lime',symbol:'♫'},
 {n:'04',name:'Loan Approval Prediction',type:'MACHINE LEARNING · CLASSIFICATION',desc:'An end-to-end loan approval project with financial feature engineering, robust preprocessing, model comparison and an interactive prediction app.',tags:['Python','Scikit-learn','XGBoost','CatBoost','SHAP','Streamlit'],repo:'https://github.com/Shiv181485/Train-Test',features:['Reusable preprocessing pipeline','Financial feature engineering','Cross-validated model comparison','Explainable predictions in Streamlit'],tone:'violet',symbol:'⌂'},
 {n:'05',name:'Stock Market Analytics Dashboard',type:'BUSINESS INTELLIGENCE · POWER BI',desc:'An interactive Power BI dashboard for exploring Indian stock performance, market trends, volatility, trading volume and sector comparisons.',tags:['Power BI','DAX','Power Query','Excel','Data Visualization'],repo:'https://github.com/Shiv181485/STOCK-MARKET-POWER--BI-',image:'https://raw.githubusercontent.com/Shiv181485/STOCK-MARKET-POWER--BI-/3811e79946ae3425d860dcec75db048c08a226f2/Screenshot%20(82).png',features:['Executive market KPIs','Price trends and volatility analysis','Sector and company comparisons','Interactive date, symbol and sector filters'],tone:'amber'},
 {n:'06',name:'CSV Cleaner',type:'DATA QUALITY · AUTOMATION',desc:'A practical data-cleaning application focused on preparing messy tabular data for analysis and downstream workflows.',tags:['Python','Pandas','Streamlit','Data Quality'],url:'https://data-cleaneros.streamlit.app/',repo:'https://github.com/Shiv181485/CSV-CLEANER',features:['Data cleaning workflows','Missing-value handling','Structured data preparation','Interactive workflow'],tone:'amber',symbol:'⌁'},
 {n:'07',name:'Weather Dashboard',type:'API INTEGRATION · DATA VISUALISATION',desc:'A responsive weather dashboard that presents live weather information through a clean, visual interface.',tags:['JavaScript','API Integration','Vercel'],url:'https://weather-dashboard-roan-nine.vercel.app/',features:['Weather API integration','Location-based information','Responsive dashboard UI'],tone:'blue',symbol:'☼'}
]
const skillGroups=[
 {icon:Code2,title:'Programming & Data',summary:'Core languages and data foundations.',items:['Python','SQL','OOP','DSA','Pandas','NumPy','PySpark']},
 {icon:Terminal,title:'Application Development',summary:'Building, integrating and testing applications.',items:['REST APIs','API Integration','Streamlit','Backend Development Concepts','Debugging','Testing']},
 {icon:Database,title:'Data & Analytics',summary:'Turning raw information into reliable insights.',items:['Data Cleaning','EDA','Data Processing','Data Validation','Statistics','Data Visualization','Reporting']},
 {icon:BrainCircuit,title:'ML & AI',summary:'From predictive models to retrieval and agents.',items:['Scikit-learn','Regression','Classification','Clustering','Model Evaluation','NLP','LLMs','RAG','Embeddings','Semantic Search','AI Agents']},
 {icon:Workflow,title:'Development & Collaboration',summary:'Practices for clear, dependable teamwork.',items:['Git','GitHub','SDLC','CI/CD Concepts','Code Review','Documentation','Troubleshooting']},
 {icon:Layers3,title:'Databases & Deployment',summary:'Data workflows from transformation to delivery.',items:['Database Concepts','Data Transformation','Streamlit Deployment','ML Pipelines','MLflow Concepts']},
 {icon:BarChart3,title:'Visualization',summary:'Communicating patterns with clear visuals.',items:['Matplotlib','Seaborn','Microsoft Excel']}
]
const automationGroups=[
 {icon:Code2,title:'Python Automation',items:['Python','Scripting','Task Automation']},
 {icon:BrainCircuit,title:'AI Automation',items:['LLM Workflows','Prompt Engineering','AI-powered Automation']},
 {icon:Cpu,title:'Agentic AI',items:['AI Agents','Tool Calling','Multi-agent Workflows']},
 {icon:Workflow,title:'Workflow Automation',items:['n8n','Workflow Orchestration','API Integration']},
 {icon:Layers3,title:'AI Applications',items:['RAG','Embeddings','Semantic Search']},
 {icon:Terminal,title:'Backend Automation',items:['FastAPI','REST APIs','Webhooks']},
 {icon:Database,title:'Data Automation',items:['ETL Pipelines','Automated Data Processing']},
 {icon:BarChart3,title:'Advanced Integration',items:['MCP','LangGraph','Automated API Workflows']}
]
const fade={hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:.65,ease:[.2,.7,.2,1]}}}
function Reveal({children,className=''}){return <motion.div className={className} variants={fade} initial="hidden" whileInView="show" viewport={{once:true,amount:.12}}>{children}</motion.div>}
function SectionHead({eyebrow,title,sub}){return <div className="section-head"><div className="eyebrow"><span/> {eyebrow}</div><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>}
function App(){
 const [menu,setMenu]=useState(false),[active,setActive]=useState('home'),[scrolled,setScrolled]=useState(false)
 useEffect(()=>{const onScroll=()=>{setScrolled(window.scrollY>24);const ids=['home','about','experience','skills','projects','research','contact'];let current='home';ids.forEach(id=>{const el=document.getElementById(id);if(el&&window.scrollY>=el.offsetTop-150)current=id});setActive(current)};window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[])
 const nav=[['about','About'],['experience','Experience'],['skills','Skills'],['projects','Projects'],['research','Research'],['contact','Contact']]
 const close=()=>setMenu(false)
 return <>
  <div className="scroll-line"/>
  <header className={`nav ${scrolled?'nav-solid':''}`}><a className="brand" href="#home" onClick={close}><span className="brand-mark">SG<span>.</span></span><span className="brand-caption">PORTFOLIO <i>2026</i></span></a>
   <nav className={menu?'nav-links open':'nav-links'}>{nav.map(([id,label])=><a key={id} className={active===id?'active':''} href={`#${id}`} onClick={close}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={close}>Let's talk <ArrowUpRight size={15}/></a></nav>
   <button className="menu-toggle" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
  </header>
  <main>
   <section className="hero wrap" id="home">
    <div className="hero-grid-bg"/>
    <div className="hero-copy">
     <div className="availability"><span className="pulse-dot"/> OPEN TO OPPORTUNITIES <span className="availability-divider">/</span> NAGPUR, INDIA</div>
     <p className="hero-kicker">HELLO, I'M</p>
     <h1>Shivam<br/><span>Ghate<span className="period">.</span></span></h1>
     <div className="hero-role"><span className="role-line"/> Python Developer <b>·</b> Data Scientist <b>·</b> AI/ML Engineer</div>
     <p className="hero-desc">I build practical software with Python, data and machine learning — turning complex information into useful products, insights and intelligent workflows.</p>
     <div className="hero-actions"><a className="btn btn-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="btn btn-ghost" href="/resume.pdf" target="_blank" rel="noreferrer"><FileText size={16}/> View résumé</a></div>
     <div className="hero-social"><a href={GITHUB} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={12}/></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn <ArrowUpRight size={12}/></a><a href="mailto:shivghate492@gmail.com"><Mail size={16}/> Email <ArrowUpRight size={12}/></a></div>
    </div>
    <div className="hero-art">
     <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
     <div className="orbit-core"><img className="hero-portrait" src={profileImage} alt="Shivam Ghate"/></div>
     <div className="float-card card-python"><span className="float-icon">Py</span><div><b>Python</b><small>Core language</small></div><span className="float-check">✓</span></div>
     <div className="float-card card-ai"><BrainCircuit size={18}/><div><b>AI / ML</b><small>Applied intelligence</small></div></div>
     <div className="float-card card-data"><Database size={17}/><div><b>Data</b><small>Insights & systems</small></div></div>
     <div className="hero-art-caption">ENGINEERING IDEAS INTO IMPACT <span>↗</span></div>
    </div>
    <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><a href="#about" aria-label="Scroll to about"><ArrowDown size={17}/></a><span className="hero-bottom-right">01 — 06 <i>SELECTED WORK</i></span></div>
   </section>

   <section className="intro-strip"><div className="wrap strip-inner"><span>PYTHON</span><i>✳</i><span>MACHINE LEARNING</span><i>✳</i><span>DATA ANALYTICS</span><i>✳</i><span>LLM APPLICATIONS</span><i>✳</i><span>AGENTIC AI</span></div></section>

   <section className="section wrap" id="about"><Reveal><SectionHead eyebrow="A LITTLE ABOUT ME" title={<>Curiosity meets<br/><em>engineering.</em></>} sub="A practical builder who enjoys understanding problems, working with data and shipping solutions that make a difference."/></Reveal>
    <div className="about-layout"><Reveal className="about-main"><div className="about-number">01 <span>/ THE PROFILE</span></div><p className="about-lead">I'm a <strong>Python and AI/ML developer</strong> with hands-on experience across data analytics, machine learning workflows and application development.</p><p className="about-text">At Codons Pvt. Ltd., I've worked across analytics and AI/ML responsibilities — from cleaning and exploring datasets to building reusable Python workflows, interactive dashboards and retrieval-based LLM applications. I care about clean implementation, clear communication and understanding the real problem behind the code.</p><p className="about-text">My next chapter is focused on deeper Python backend engineering, production-ready AI systems and <strong>Agentic AI</strong>: applications that can reason through tasks, use tools responsibly and work reliably.</p><a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">More about my journey <ArrowUpRight size={15}/></a></Reveal>
     <Reveal className="about-side">
      <div className="profile-card">
       <div className="profile-top"><div className="avatar"><img className="profile-portrait" src={profileImage} alt="Shivam Ghate"/></div><div><div className="profile-name">Shivam Ghate</div><div className="profile-title">Python · AI/ML · Analytics</div></div><span className="profile-status"><i/> ACTIVE</span></div>
       <div className="profile-divider"/>
       <div className="profile-facts"><div><MapPin/><span>Based in</span><b>Nagpur, Maharashtra</b></div><div><GraduationCap/><span>Education</span><b>B.E. Information Technology</b></div><div><BriefcaseBusiness/><span>Current role</span><b>Data Scientist – AI/ML</b></div><div><Sparkles/><span>Exploring next</span><b>Agentic AI Engineering</b></div></div>
       <div className="profile-bottom"><span>ALWAYS LEARNING. ALWAYS BUILDING.</span><span>↗</span></div>
      </div>
      <div className="stat-row"><div><b>2027</b><span>GRADUATION</span></div><div><b>06+</b><span>PROJECTS</span></div></div>
     </Reveal>
    </div>
   </section>

   <section className="section section-muted" id="experience"><div className="wrap"><Reveal><SectionHead eyebrow="WHERE I'VE BEEN" title={<>Experience that<br/><em>builds forward.</em></>} sub="Learning by contributing to real workflows, collaborating with teams and solving practical data problems."/></Reveal>
    <div className="timeline"><Reveal className="timeline-item"><div className="timeline-date">SEP 2026 — PRESENT <span className="current-tag">CURRENT</span></div><div className="timeline-marker"><span/></div><div className="timeline-content"><div className="timeline-top"><div><h3>Data Scientist – AI/ML</h3><p className="company">Codons Pvt. Ltd. <span>·</span> Nagpur, Maharashtra</p></div><span className="timeline-index">01</span></div><p>Contributing to end-to-end AI/ML workflows, Python development and LLM-based applications.</p><ul><li>Develop and evaluate machine learning workflows across data preparation, feature engineering, training and validation.</li><li>Build reusable Python workflows with Pandas, NumPy, Scikit-learn and SQL.</li><li>Work with NLP, embeddings, semantic search, RAG and LLM application workflows.</li><li>Support testing, debugging, deployment, monitoring and experiment tracking practices.</li></ul><div className="tag-row"><span>Python</span><span>Scikit-learn</span><span>RAG</span><span>LLMs</span><span>SQL</span></div></div></Reveal>
     <Reveal className="timeline-item"><div className="timeline-date">MAR 2026 — SEP 2026</div><div className="timeline-marker"><span/></div><div className="timeline-content"><div className="timeline-top"><div><h3>Data Analytics Intern</h3><p className="company">Codons Pvt. Ltd. <span>·</span> Nagpur, Maharashtra</p></div><span className="timeline-index">02</span></div><p>Worked on customer and financial datasets, analytical reporting and interactive data applications.</p><ul><li>Performed data cleaning, exploratory analysis, validation and transformation.</li><li>Analysed credit-risk indicators and developed visualisations and interactive dashboards.</li><li>Used Python, Pandas, NumPy, SQL and Streamlit in reporting workflows.</li><li>Supported Git/GitHub version control, deployment and troubleshooting.</li></ul><div className="tag-row"><span>Data Analysis</span><span>Pandas</span><span>NumPy</span><span>Streamlit</span><span>SQL</span></div></div></Reveal>
    </div>
   </div></section>

   <section className="section wrap" id="skills"><Reveal><SectionHead eyebrow="MY TOOLKIT" title={<>Tools for thoughtful<br/><em>problem solving.</em></>} sub="A growing engineering toolkit across programming, analytics, machine learning and application delivery."/></Reveal>
    <div className="skills-grid">{skillGroups.map((g,i)=><Reveal className="skill-card" key={g.title}><div className="skill-card-head"><span className="skill-icon"><g.icon size={19}/></span><span className="skill-count">{String(i+1).padStart(2,'0')}</span></div><h3>{g.title}</h3><p className="skill-summary">{g.summary}</p><div className="skill-pills">{g.items.map(t=><span key={t}>{t}</span>)}</div></Reveal>)}</div>
    <Reveal className="automation-heading"><div className="eyebrow"><span/> AI AUTOMATION SKILLS</div><h3>Building intelligent workflows.</h3><p>Automation, agents and AI application technologies across the stack.</p></Reveal>
    <div className="automation-grid">{automationGroups.map((g,i)=><Reveal className="automation-card" key={g.title}><div className="automation-card-head"><span className="automation-icon"><g.icon size={18}/></span><span className="skill-count">{String(i+1).padStart(2,'0')}</span></div><h4>{g.title}</h4><div className="skill-pills">{g.items.map(t=><span key={t}>{t}</span>)}</div></Reveal>)}</div>
    <Reveal className="learning-banner"><div className="learning-icon"><BrainCircuit size={24}/></div><div><div className="eyebrow">CURRENT LEARNING FOCUS</div><h3>From Python foundations to autonomous AI workflows.</h3><p>Exploring backend engineering and deployment while building toward reliable LLM, RAG and agentic systems with evaluation, observability and human-in-the-loop controls.</p></div><div className="learning-stack"><span>FASTAPI</span><span>POSTGRESQL</span><span>DOCKER</span><span>LANGGRAPH</span><span>MCP</span></div></Reveal>
   </section>

   <section className="section section-muted" id="projects"><div className="wrap"><Reveal><SectionHead eyebrow="SELECTED WORK" title={<>Projects built to<br/><em>solve real problems.</em></>} sub="A selection of applications across business intelligence, data science, automation and interactive analytics."/></Reveal>
    <div className="projects-grid">{projects.map(p=><Reveal className={`project-card ${p.tone} ${p.image?'has-preview':''}`} key={p.n}><div className="project-visual"><div className="project-visual-top"><span>SHIVAM.GHATE / WORK_{p.n}</span><span>↗</span></div>{p.image?<img className="project-preview-image" src={p.image} alt={`${p.name} dashboard preview`}/>:<><div className="project-symbol">{p.symbol}</div><div className="visual-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="visual-orbit"/></>}</div><div className="project-info"><div className="project-type">{p.type}</div><div className="project-title-row"><h3>{p.name}</h3><span>{p.n}</span></div><p>{p.desc}</p><ul>{p.features.map(f=><li key={f}><CheckCircle2 size={13}/>{f}</li>)}</ul><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-links">{p.url?<a href={p.url} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14}/></a>:<span className="in-progress">Project details</span>}{p.repo&&<a href={p.repo} target="_blank" rel="noreferrer">Source code <Github size={14}/></a>}</div></div></Reveal>)}</div>
    <div className="all-projects"><span>MORE EXPERIMENTS & SOURCE CODE</span><a href={GITHUB} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={15}/></a></div>
   </div></section>

   <section className="section wrap" id="research"><Reveal><SectionHead eyebrow="RESEARCH & EDUCATION" title={<>Learning with a<br/><em>research mindset.</em></>} sub="Building a strong foundation through formal study, practical implementation and technical exploration."/></Reveal>
    <div className="research-grid"><Reveal className="research-card research-paper"><div className="research-card-top"><span className="research-icon"><FileText size={20}/></span><span className="research-label">PUBLISHED RESEARCH</span></div><h3>E-Commerce Growth Analytics</h3><p>Research connected to e-commerce growth analytics, exploring how data-driven methods can support business understanding and decision-making.</p><div className="research-meta"><span>IJERST</span><span>Research article</span></div><a href="https://ijerst.org/index.php/ijerst/article/view/4788" target="_blank" rel="noreferrer" className="text-link">Read published paper <ExternalLink size={14}/></a></Reveal>
     <Reveal className="research-card education-card"><div className="research-card-top"><span className="research-icon"><GraduationCap size={20}/></span><span className="research-label">EDUCATION</span></div><h3>Bachelor of Engineering</h3><p className="education-major">Information Technology</p><p>Priyadarshini College of Engineering</p><div className="education-meta"><div><span>EXPECTED GRADUATION</span><b>2027</b></div></div></Reveal></div>
   </section>

   <section className="contact-section" id="contact"><div className="wrap contact-wrap"><Reveal><div className="eyebrow"><span/> LET'S CONNECT</div><h2>Have a problem<br/>worth <em>building for?</em></h2><p>I'm interested in opportunities where I can contribute, keep learning and build meaningful products with Python, data and AI.</p><a className="btn btn-primary contact-btn" href="mailto:shivghate492@gmail.com">Start a conversation <ArrowUpRight size={17}/></a></Reveal><Reveal className="contact-details"><a href="mailto:shivghate492@gmail.com"><span><Mail size={17}/></span><div><small>EMAIL</small><b>shivghate492@gmail.com</b></div><ArrowUpRight size={15}/></a><a href="tel:+919970598020"><span><Phone size={17}/></span><div><small>PHONE</small><b>+91 99705 98020</b></div><ArrowUpRight size={15}/></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><span><Linkedin size={17}/></span><div><small>LINKEDIN</small><b>Connect professionally</b></div><ArrowUpRight size={15}/></a><a href={GITHUB} target="_blank" rel="noreferrer"><span><Github size={17}/></span><div><small>GITHUB</small><b>Explore my repositories</b></div><ArrowUpRight size={15}/></a></Reveal></div></section>
  </main>
  <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">SG<span>.</span></span></a><span>DESIGNED & BUILT BY SHIVAM GHATE</span><span>© 2026 · BUILT WITH PURPOSE <i>↗</i></span></div></footer>
 </>
}
export default App
