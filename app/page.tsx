'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Braces, BrainCircuit, Check, ChevronDown,
  BarChart3, BriefcaseBusiness, CircleDot, Code2, Database, Download, GitBranch, Layers3, LoaderCircle, Menu, MessageSquare, Network,
  Send, ShieldCheck, Tags, Workflow, X,
} from 'lucide-react';
import TrainingLab from '../components/training-lab';
import ProductIdeas from '../components/product-ideas';
import HeroOrb from '../components/hero-orb';
import ModelLandscape from '../components/model-landscape';
import AiFuture from '../components/ai-future';
import PersonalLife from '../components/personal-life';
import Recommendations from '../components/recommendations';

const services = [
  {
    title: 'AI model training',
    category: 'Human intelligence',
    icon: BrainCircuit,
    description: 'Expert human feedback, high-quality training data, and rigorous evaluation for more capable, reliable AI models.',
    tags: ['Data annotation', 'RLHF', 'Model evaluation', 'AI training tasks'],
    detail: 'From labeling and ranking to thoughtful response evaluation, I work on the human signals that make models more useful.',
  },
  {
    title: 'AI-powered applications',
    category: 'Applied intelligence',
    icon: Code2,
    description: 'Purpose-built software that puts AI to work in real workflows, with intuitive interfaces and thoughtful engineering.',
    tags: ['LLM integration', 'AI agents', 'Web applications', 'Automation'],
    detail: 'I turn ideas into practical AI-enabled products, from an early prototype to a scalable application.',
  },
  {
    title: 'Digital marketplaces',
    category: 'Connected ecosystems',
    icon: Network,
    description: 'Platforms that connect people, businesses, and opportunities through intelligent systems and seamless experiences.',
    tags: ['Marketplace platforms', 'Matching systems', 'Workflow tools', 'Platform engineering'],
    detail: 'I explore digital platforms that make it easier for the right people and opportunities to find each other.',
  },
];

const processSteps = [
  { icon: CircleDot, title: 'Discover', description: 'Understand your goals, users, data, and requirements.' },
  { icon: Database, title: 'Prepare', description: 'Establish the right data, architecture, and quality criteria.' },
  { icon: Workflow, title: 'Build', description: 'Train, engineer, test, and refine with human insight.' },
  { icon: Layers3, title: 'Evolve', description: 'Improve through evaluation, feedback, and iteration.' },
];

const trainingPlatforms = [
  { name: 'Snorkel AI', description: 'Expert-curated training data and model benchmarks', href: 'https://snorkel.ai/' },
  { name: 'Handshake AI', description: 'AI training and evaluation fellowship', href: 'https://joinhandshake.com/ai/' },
  { name: 'DataAnnotation', description: 'Specialized AI training and annotation projects', href: 'https://www.dataannotation.tech/' },
  { name: 'Outlier', description: 'Human feedback from subject-matter experts', href: 'https://outlier.ai/' },
  { name: 'Alignerr', description: 'Expert-led AI training across multiple disciplines', href: 'https://www.alignerr.com/' },
  { name: 'Mercor', description: 'Expert contributions, model evaluation, and benchmarks', href: 'https://www.mercor.com/' },
];

const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#solutions' },
  { label: 'AI models', href: '#ai-models' },
  { label: 'AI training', href: '#training-examples' },
  { label: 'Products', href: '#product-ideas' },
  { label: 'AI future', href: '#ai-future' },
  { label: 'My approach', href: '#approach' },
  { label: 'Hobbies', href: '#hobbies' },
];

const profileLinks = [
  { label: 'LinkedIn', href: '', icon: BriefcaseBusiness, download: false },
  { label: 'GitHub', href: '', icon: GitBranch, download: false },
  { label: 'Download CV', href: '', icon: Download, download: true },
];

const questions = [
  { question: 'What kinds of AI training work do you focus on?', answer: 'My focus includes response evaluation, data annotation, human preference feedback, coding and reasoning tasks, and multimodal evaluation. We can discuss the expertise and quality requirements for your particular project.' },
  { question: 'Can you help me build an AI-powered application?', answer: 'Yes. I can help shape your idea, design the user experience, and build an application that integrates AI into a practical workflow, from an initial prototype through further development.' },
  { question: 'What types of marketplaces are you interested in?', answer: 'I focus on digital platforms that connect people, businesses, and opportunities. Examples include talent marketplaces, matching platforms, and tools that support discovery and project workflows.' },
  { question: 'How do you approach quality in AI training?', answer: 'I start by understanding the task and its evaluation criteria, then focus on consistent human judgment, clear feedback, and reviewing results as the work evolves.' },
  { question: 'How can I collaborate with you?', answer: 'Tell me about your goals, the type of support you need, and any relevant requirements using the inquiry form. We can then discuss a suitable scope and next steps together.' },
];

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="Darren home">
      <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
      <span>DARREN<span className="brand-period">.</span></span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [sending, setSending] = useState(false);
  const [submission, setSubmission] = useState<{ kind: 'success' | 'error'; message: string } | null>(null);
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  useEffect(() => {
    const sections = navigation.map((item) => ({ href: item.href, element: document.getElementById(item.href.slice(1)) }));
    function updateActiveSection() {
      let current = '';
      for (const section of sections) {
        if (section.element && section.element.getBoundingClientRect().top <= 150) current = section.href;
      }
      if ((document.getElementById('faq')?.getBoundingClientRect().top ?? Infinity) <= 150) current = '';
      setActiveSection(current);
    }
    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
      }
    }
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  function chooseService(service: string) {
    setSelectedService(service);
    setSubmission(null);
  }

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setSubmission(null);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        setSubmission({ kind: 'error', message: result?.message || 'Your message could not be sent. Please try again.' });
        return;
      }

      form.reset();
      setSelectedService('');
      setSubmission({ kind: 'success', message: result?.message || 'Your message has been sent. Thank you!' });
    } catch {
      setSubmission({ kind: 'error', message: 'Your message could not be sent. Please check your connection and try again.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <main id="home">
      <a className="skip-link" href="#about">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => <a key={item.href} href={item.href} aria-current={activeSection === item.href ? 'location' : undefined}>{item.label}</a>)}
          </nav>
          <a href="#contact" className="header-cta">Let&apos;s talk <ArrowUpRight size={16} strokeWidth={1.8} /></a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="mobile-nav" id="mobile-menu" aria-label="Mobile navigation">
          {navigation.map((item) => <a key={item.href} href={item.href} aria-current={activeSection === item.href ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={18} /></a>)}
          <a href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk<ArrowUpRight size={18} /></a>
        </nav>}
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="shell hero-inner">
          <HeroOrb />
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><span className="signal-dot" /> SOFTWARE ENGINEERING &amp; AI MODEL TRAINING</div>
            <h1 id="hero-title">Hi, I&apos;m Darren.<br /><span className="hero-gradient">Building with AI.</span></h1>
            <p>I work at the intersection of software engineering and artificial intelligence, with a focus on AI model training, intelligent applications, and digital marketplaces.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Let&apos;s collaborate <ArrowUpRight size={19} /></a>
              <a className="button button-secondary" href="#solutions">Explore my work <ArrowDownRight size={18} /></a>
            </div>
            <div className="profile-links" role="group" aria-label="Professional profiles and CV">
              {profileLinks.map(({ label, href, icon: Icon, download }) => href ? (
                <a key={label} className="profile-link" href={href} download={download || undefined} target={download ? undefined : '_blank'} rel={download ? undefined : 'noopener noreferrer'}>
                  <Icon size={17} aria-hidden="true" />{label}
                  {!download && <ArrowUpRight size={13} className="profile-link-arrow" aria-hidden="true" />}
                </a>
              ) : (
                <span key={label} className="profile-link" role="link" aria-disabled="true" title="Coming soon">
                  <Icon size={17} aria-hidden="true" />{label}
                  {!download && <ArrowUpRight size={13} className="profile-link-arrow" aria-hidden="true" />}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="shell hero-bottom">
          <span className="hero-bottom-label">MY FOCUS</span>
          <div><BrainCircuit size={19} /> <span>Model training</span></div>
          <div><Database size={19} /> <span>Data quality</span></div>
          <div><Braces size={19} /> <span>AI applications</span></div>
          <div><Network size={19} /> <span>Marketplaces</span></div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="shell about-panel">
          <div className="about-photo"><Image src="/darren-speaking.webp" alt="Darren presenting an AI training and inference project to an audience" fill sizes="(max-width: 600px) 100vw, 55vw" className="about-personal-image" /><div className="about-photo-caption"><span className="signal-dot" /> AI &amp; software engineering</div></div>
          <div className="about-copy"><div className="eyebrow section-eyebrow"><span /> ABOUT ME</div><h2>Driven by curiosity.<br />Built around AI.</h2><p>I&apos;m Darren, a software engineer interested in the intersection of human intelligence and emerging technology. My focus is on thoughtful AI training, practical applications, and digital experiences built around people.</p><p>I enjoy exploring new technologies, turning ideas into practical projects, and sharing what I learn along the way.</p><a className="text-link" href="#hobbies">Get to know me <ArrowUpRight size={17} /></a></div>
        </div>
      </section>

      <section className="section solutions-section" id="solutions">
        <div className="shell">
          <div className="section-heading">
            <div><div className="eyebrow section-eyebrow"><span /> MY EXPERTISE</div><h2>Intelligence, <br className="desktop-break" />put to work.</h2></div>
            <p>From the human feedback behind great models to the software people use every day, I explore three connected areas of AI and engineering.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              const expanded = expandedService === index;
              return (
                <article className={`service-card service-card-${index + 1}`} key={service.title}>
                  <div className="service-top"><div className="service-icon"><Icon size={34} strokeWidth={1.5} /></div><span className="card-category">{service.category}</span></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  {expanded && <p className="expanded-detail" id={`service-detail-${index}`}>{service.detail}</p>}
                  <button className="service-more" aria-expanded={expanded} aria-controls={expanded ? `service-detail-${index}` : undefined} onClick={() => setExpandedService(expanded ? null : index)}>{expanded ? 'Show less' : 'Learn more'} <ArrowUpRight size={17} /></button>
                  {expanded && <a className="service-inquiry" href="#contact" onClick={() => chooseService(service.title)}>Discuss this service <ArrowRight size={16} /></a>}
                </article>
              );
            })}
          </div>
          <ModelLandscape />
        </div>
      </section>

      <section className="section training-section" id="training-examples" aria-labelledby="training-title">
        <div className="shell">
          <div className="section-heading">
            <div><div className="eyebrow section-eyebrow"><span /> AI TRAINING EXAMPLES</div><h2 id="training-title">AI training<br />in practice.</h2></div>
            <p>Explore sample tasks that show how human expertise helps AI models understand, reason, and respond more accurately.</p>
          </div>
          <div className="training-grid">
            <article className="training-card">
              <div className="training-card-heading"><span className="training-icon"><MessageSquare size={21} /></span><div><h3>Response ranking</h3><p>Human preference &amp; evaluation</p></div></div>
              <div className="training-sample">
                <span className="sample-label">USER PROMPT</span>
                <p>Explain photosynthesis in one sentence.</p>
                <div className="sample-response preferred-response"><span className="response-letter">A</span><p>Plants use sunlight to turn water and carbon dioxide into sugars and oxygen.</p><span className="preferred-badge"><Check size={13} /> Preferred</span></div>
                <div className="sample-response"><span className="response-letter">B</span><p>Plants get sunlight and make food.</p></div>
              </div>
              <div className="training-outcome"><Check size={17} /><span><strong>Human feedback</strong> rewards accuracy, completeness, and clarity.</span></div>
            </article>
            <article className="training-card">
              <div className="training-card-heading"><span className="training-icon purple-icon"><Tags size={21} /></span><div><h3>Data annotation</h3><p>Text classification &amp; labeling</p></div></div>
              <div className="training-sample">
                <span className="sample-label">CUSTOMER FEEDBACK</span>
                <p>&ldquo;The order arrived early, but the packaging was damaged.&rdquo;</p>
                <div className="annotation-rows">
                  <div><span>Sentiment</span><span className="annotation-label amber-label">Mixed</span></div>
                  <div><span>Positive topic</span><span className="annotation-label green-label">Delivery speed</span></div>
                  <div><span>Negative topic</span><span className="annotation-label rose-label">Packaging</span></div>
                </div>
              </div>
              <div className="training-outcome"><Check size={17} /><span><strong>Structured labels</strong> help models recognize context and meaning.</span></div>
            </article>
            <article className="training-card">
              <div className="training-card-heading"><span className="training-icon cyan-icon"><Code2 size={21} /></span><div><h3>Coding &amp; reasoning</h3><p>Code evaluation &amp; problem solving</p></div></div>
              <div className="training-sample">
                <span className="sample-label">REVIEW TASK</span>
                <p>Identify the edge case in this Python function.</p>
                <pre className="sample-code"><code><span>def</span> average(nums):{'\n'}    <span>return</span> sum(nums) / len(nums)</code></pre>
                <div className="code-review"><span className="review-indicator" /><div><strong>Issue identified</strong><p>An empty list causes division by zero. Handle empty input before calculating.</p></div></div>
              </div>
              <div className="training-outcome"><Check size={17} /><span><strong>Expert review</strong> improves logical reasoning and code reliability.</span></div>
            </article>
            <article className="training-card">
              <div className="training-card-heading"><span className="training-icon"><BarChart3 size={21} /></span><div><h3>Multimodal evaluation</h3><p>Image, chart &amp; text understanding</p></div></div>
              <div className="training-sample chart-sample">
                <div className="sample-chart" role="img" aria-label="Sales bar chart: Monday 12, Tuesday 24, Wednesday 18">
                  <span className="sample-label">DAILY SALES</span>
                  <div className="chart-bars" aria-hidden="true"><div><span>12</span><i style={{ height: '36px' }} /><small>Mon</small></div><div className="chart-highlight"><span>24</span><i style={{ height: '72px' }} /><small>Tue</small></div><div><span>18</span><i style={{ height: '54px' }} /><small>Wed</small></div></div>
                </div>
                <div className="chart-question"><span className="sample-label">VISUAL QUESTION</span><p>Which day had the highest sales?</p><div className="chart-answer"><Check size={15} /><span>Tuesday, 24 sales</span></div></div>
              </div>
              <div className="training-outcome"><Check size={17} /><span><strong>Verified answers</strong> improve visual comprehension and factual consistency.</span></div>
            </article>
          </div>
          <TrainingLab />
          <a href="#contact" className="button button-secondary training-cta" onClick={() => chooseService('AI model training')}>Discuss an AI training project <ArrowUpRight size={17} /></a>
          <section className="training-platforms" id="training-platforms" aria-labelledby="platforms-title">
            <div className="platforms-heading">
              <div><div className="eyebrow section-eyebrow"><span /> AI TRAINING ECOSYSTEM</div><h3 id="platforms-title">Explore AI training platforms.</h3></div>
              <p>Discover established platforms where human expertise contributes to AI training, data development, and model evaluation.</p>
            </div>
            <div className="platforms-grid">
              {trainingPlatforms.map((platform) => (
                <a className="platform-card" key={platform.name} href={platform.href} target="_blank" rel="noopener noreferrer">
                  <div><h4>{platform.name}</h4><p>{platform.description}</p></div>
                  <ArrowUpRight size={19} strokeWidth={1.7} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </section>

      <ProductIdeas onChooseService={chooseService} />

      <AiFuture onChooseService={chooseService} />

      <section className="section approach-section" id="approach">
        <div className="shell">
          <div className="section-heading approach-heading">
            <div><div className="eyebrow section-eyebrow"><span /> HOW I WORK</div><h2>Built with purpose.<br />Refined with insight.</h2></div>
            <p>I combine human judgment, technical execution, and continuous feedback throughout the AI development lifecycle.</p>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return <article className="process-step" key={step.title}><div className="process-top"><span className="process-icon"><Icon size={25} strokeWidth={1.6} /></span><span className="step-number">0{index + 1}</span></div><h3>{step.title}</h3><p>{step.description}</p></article>;
            })}
          </div>
          <div className="quality-panel"><div className="quality-intro"><ShieldCheck size={28} strokeWidth={1.6} /><div><h3>Quality at every stage.</h3><p>Thoughtful evaluation is part of the work from the beginning.</p></div></div><div className="quality-checklist"><span><Check size={15} /> Clear evaluation criteria</span><span><Check size={15} /> Human review</span><span><Check size={15} /> Iterative improvement</span></div></div>
        </div>
      </section>

      <PersonalLife />

      <Recommendations />

      <section className="section faq-section" id="faq">
        <div className="shell faq-grid">
          <div className="faq-heading"><div className="eyebrow section-eyebrow"><span /> COMMON QUESTIONS</div><h2>Let's answer<br />your questions.</h2><p>Learn more about my work, interests, and how we can collaborate.</p><a className="text-link" href="#contact">Have another question? <ArrowUpRight size={17} /></a></div>
          <div className="faq-list">{questions.map((item) => <details className="faq-item" name="darren-faq" key={item.question}><summary>{item.question}<span className="faq-chevron"><ChevronDown size={19} /></span></summary><p>{item.answer}</p></details>)}</div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="shell contact-grid">
          <div className="contact-copy"><div className="eyebrow section-eyebrow"><span /> LET&apos;S CONNECT</div><h2>Let&apos;s build<br />what&apos;s <span>next.</span></h2><p>Have an AI training initiative, an application idea, or a marketplace you want to bring to life? I&apos;d love to hear about it.</p><div className="contact-status"><span className="signal-dot" /> Open to new collaborations</div>{contactEmail && <a href={`mailto:${contactEmail}`} className="text-link contact-email">{contactEmail} <ArrowUpRight size={17} /></a>}</div>
          <form className="contact-form" onSubmit={sendInquiry} onChange={() => setSubmission(null)} aria-busy={sending}>
            <div className="form-row"><label>Your name<input autoComplete="name" name="name" required maxLength={100} disabled={sending} placeholder="Jane Smith" /></label><label>Email address<input type="email" autoComplete="email" name="email" required maxLength={254} disabled={sending} placeholder="jane@company.com" /></label></div>
            <label>What are you interested in?<span className="select-wrap"><select name="service" required value={selectedService} disabled={sending} onChange={(event) => chooseService(event.target.value)}><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}<option>Other collaboration</option></select><ChevronDown size={17} /></span></label>
            <label>Tell me about your project<textarea name="message" rows={4} required maxLength={5000} disabled={sending} placeholder="A little about what you're building…" /></label>
            <div className="contact-honeypot" aria-hidden="true"><label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
            <button className="button button-primary form-submit" type="submit" disabled={sending}>{sending ? 'Sending message…' : 'Send message'} {sending ? <LoaderCircle className="send-spinner" size={19} /> : <Send size={18} />}</button>
            {submission && <div className={`contact-feedback contact-feedback-${submission.kind}`} role={submission.kind === 'error' ? 'alert' : 'status'}>{submission.kind === 'success' && <Check size={20} />}<p>{submission.message}</p></div>}
          </form>
        </div>
      </section>

      <footer className="footer"><div className="shell footer-main"><div><Logo /><p>Software engineering &amp; artificial intelligence.</p></div><nav aria-label="Footer navigation">{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}<a href="#recommendations">Recommendations</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></nav><a className="back-top" href="#home" aria-label="Back to top"><ArrowUpRight size={20} /></a></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} Darren. All rights reserved.</span><span>Designed for a more intelligent future.</span></div></footer>
    </main>
  );
}
