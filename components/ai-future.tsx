'use client';

import { useState, type CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, Bot, BrainCircuit, Cpu, ScanEye, ShieldCheck, Workflow } from 'lucide-react';

const pathways = [
  {
    id: 'agents', name: 'Agentic AI', icon: Workflow, color: '#7198ff',
    steps: ['AI assistants', 'Long-running agents', 'Multi-agent coordination'],
    description: 'AI systems are progressing toward assistants that can plan, use tools, and carry out longer tasks with ongoing human guidance.',
    signal: 'OpenAI’s GPT-6.3 Astra introduces persistent reasoning for extended coding, design, and research tasks.',
    opportunity: 'Coordinated specialist agents could manage more complex workflows, with checkpoints for people to review important decisions.',
    relevance: 'Agent-enabled applications, tool-use evaluation, and human feedback for multi-step tasks.',
    service: 'AI-powered applications',
    source: 'OpenAI — GPT-6.3 Astra', href: 'https://openai.com/index/introducing-gpt-6-3-astra/',
  },
  {
    id: 'multimodal', name: 'Multimodal AI', icon: ScanEye, color: '#bd9cff',
    steps: ['Text, image & audio', 'Real-time interaction', 'Context-aware experiences'],
    description: 'Models that interpret written, visual, and spoken information are opening new ways for people to interact with software.',
    signal: 'Google DeepMind’s Gemini Live 1 processes conversational audio and visual information as it arrives.',
    opportunity: 'Future interfaces could combine speech, vision, documents, and situational context into more natural, personalized experiences.',
    relevance: 'Visual and audio data evaluation, multimodal annotation, and AI-powered user experiences.',
    service: 'AI model training',
    source: 'Google DeepMind — Gemini Live 1', href: 'https://deepmind.google/models/model-cards/gemini-live-1/',
  },
  {
    id: 'efficiency', name: 'Efficient AI', icon: Cpu, color: '#78dfbe',
    steps: ['Large & compact models', 'On-device + cloud AI', 'Adaptive computing'],
    description: 'More efficient models and deployment tools expand where AI can operate, from cloud infrastructure to local devices.',
    signal: 'Google AI Edge already provides tools for deploying language models and other machine-learning systems on devices.',
    opportunity: 'Applications could dynamically allocate work across local and remote models according to latency, cost, privacy requirements, and available hardware.',
    relevance: 'Practical application architecture, model integration, and evaluation across different deployment environments.',
    service: 'AI-powered applications',
    source: 'Google for Developers — AI Edge', href: 'https://developers.google.com/edge',
  },
  {
    id: 'embodied', name: 'Embodied AI', icon: Bot, color: '#ffc989',
    steps: ['Specialized robots', 'Vision-language-action', 'Adaptable physical systems'],
    description: 'AI research increasingly connects perception, reasoning, and action in the physical world.',
    signal: 'Gemini Robotics combines visual and language inputs with robot control and embodied reasoning capabilities.',
    opportunity: 'As research matures, robots could adapt more effectively to unfamiliar tasks, environments, and equipment.',
    relevance: 'Multimodal training datasets, visual understanding, and human evaluation of real-world tasks.',
    service: 'AI model training',
    source: 'Google DeepMind — Gemini Robotics', href: 'https://deepmind.google/models/gemini-robotics/',
  },
  {
    id: 'evaluation', name: 'Reliable AI', icon: ShieldCheck, color: '#79cfff',
    steps: ['Human feedback', 'Continuous evaluation', 'Auditable AI oversight'],
    description: 'As AI systems take on more complex responsibilities, consistent evaluation and transparent review become more important.',
    signal: 'Anthropic describes combining human, model, and code-based grading, then running regression evaluations throughout an agent’s lifecycle.',
    opportunity: 'Reliable AI systems could incorporate ongoing testing, traceable decisions, and clear escalation to human reviewers.',
    relevance: 'Expert data annotation, quality assurance, comparison tasks, and repeatable evaluation workflows.',
    service: 'AI model training',
    source: 'Anthropic — Evaluating AI agents', href: 'https://www.anthropic.com/research/demystifying-evals-for-ai-agents',
  },
];

export default function AiFuture({ onChooseService }: { onChooseService: (service: string) => void }) {
  const [activePathway, setActivePathway] = useState(0);
  const pathway = pathways[activePathway];
  const ActiveIcon = pathway.icon;

  return (
    <section className="section future-section" id="ai-future" aria-labelledby="future-title">
      <div className="shell">
        <div className="section-heading">
          <div><div className="eyebrow section-eyebrow"><span /> THE FUTURE OF AI</div><h2 id="future-title">The next frontier.<br />Beyond today's AI.</h2></div>
          <p>Explore the directions shaping intelligent technology, from current capabilities to emerging research and longer-term possibilities.</p>
        </div>

        <figure className="future-graph">
          <div className="future-graph-toolbar"><div className="future-graph-title"><BrainCircuit size={22} strokeWidth={1.7} /><span>AI technology development roadmap</span></div><span className="future-graph-instruction">Select a pathway to explore</span></div>

          <div className="future-graph-axis" aria-hidden="true">
            <span className="future-axis-direction">TECHNOLOGY</span>
            <div><span>2026 / CURRENT</span><strong>Foundation</strong></div>
            <div><span>EMERGING</span><strong>Next wave</strong></div>
            <div><span>LONGER HORIZON</span><strong>Future potential</strong></div>
          </div>

          <div className="future-pathways" aria-label="AI development pathways">
            {pathways.map((item, index) => {
              const Icon = item.icon;
              return (
                <button key={item.id} type="button" className={`future-pathway${activePathway === index ? ' future-pathway-active' : ''}`} style={{ '--pathway-color': item.color } as CSSProperties} aria-pressed={activePathway === index} aria-controls="future-detail" aria-label={`${item.name}: ${item.steps.join(' to ')}`} onClick={() => setActivePathway(index)}>
                  <span className="future-pathway-name"><span className="future-pathway-icon"><Icon size={20} strokeWidth={1.7} /></span><strong>{item.name}</strong></span>
                  {item.steps.map((step, stepIndex) => <span className={`future-milestone future-milestone-${stepIndex + 1}`} key={step}><span className="future-dot" aria-hidden="true" /> <span className="future-milestone-label">{step}</span></span>)}
                </button>
              );
            })}
          </div>

          <figcaption className="future-caption"><span className="future-caption-dot" /> Qualitative technology outlook based on developments available in December 2026. Adoption and timing will vary.</figcaption>
        </figure>

        <div className="future-detail" id="future-detail" style={{ '--pathway-color': pathway.color } as CSSProperties} aria-live="polite">
          <div className="future-detail-intro"><span className="future-detail-icon"><ActiveIcon size={28} strokeWidth={1.65} /></span><h3>{pathway.name}</h3><p>{pathway.description}</p></div>
          <div className="future-insight"><span className="sample-label">CURRENT RESEARCH SIGNAL</span><p>{pathway.signal}</p><a href={pathway.href} target="_blank" rel="noopener noreferrer" className="future-source">{pathway.source} <ArrowUpRight size={14} /></a></div>
          <div className="future-insight"><span className="sample-label">LONGER-TERM OPPORTUNITY</span><p>{pathway.opportunity}</p></div>
          <div className="future-relevance"><div><span className="sample-label">WHERE S4-TECH CAN CONTRIBUTE</span><p>{pathway.relevance}</p></div><a className="text-link" href="#contact" onClick={() => onChooseService(pathway.service)}>Explore a project <ArrowRight size={16} /></a></div>
        </div>
      </div>
    </section>
  );
}
