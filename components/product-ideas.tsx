'use client';

import { useState } from 'react';
import { ArrowUpRight, Bot, Check, FileText, MessageSquare, Network, Search, Sparkles } from 'lucide-react';

const ideas = [
  {
    name: 'AI assistants',
    icon: Bot,
    title: 'An AI teammate for everyday work.',
    description: 'Build assistants that understand business workflows, help people find answers, and support repeatable tasks inside the tools they already use.',
    features: ['Context-aware conversations', 'Knowledge retrieval', 'Workflow assistance'],
    service: 'AI-powered applications',
  },
  {
    name: 'Document intelligence',
    icon: FileText,
    title: 'Turn complex documents into useful information.',
    description: 'Create AI-powered tools that extract key details, organize information, and help teams review large volumes of documents efficiently.',
    features: ['Document parsing', 'Structured information', 'Human review workflows'],
    service: 'AI-powered applications',
  },
  {
    name: 'Talent marketplaces',
    icon: Network,
    title: 'Connect specialized talent with the right projects.',
    description: 'Develop marketplaces with intuitive discovery, intelligent matching, and tools to manage projects from initial search to collaboration.',
    features: ['Skills-based discovery', 'Project matching', 'Marketplace workflows'],
    service: 'Digital marketplaces',
  },
];

function AssistantPreview() {
  return (
    <div className="concept-window assistant-concept">
      <div className="concept-toolbar"><span><Bot size={19} /> AI Assistant</span><span className="concept-online"><span className="signal-dot" /> Online</span></div>
      <div className="concept-chat"><div className="concept-user">Summarize today&apos;s support requests.</div><div className="concept-bot"><Sparkles size={19} /><div><p>Here&apos;s today&apos;s overview.</p><div className="concept-metrics"><div><strong>3</strong><span>Billing</span></div><div><strong>2</strong><span>Technical</span></div><div><strong>1</strong><span>Account</span></div></div><p className="concept-note">The billing requests are the largest group.</p></div></div></div>
    </div>
  );
}

function DocumentPreview() {
  return (
    <div className="concept-window document-concept">
      <div className="concept-toolbar"><span><FileText size={19} /> Document review</span><span className="concept-online"><Check size={15} /> Extracted</span></div>
      <div className="concept-document"><div className="document-sheet"><FileText size={24} /><strong>Example agreement</strong><span>Supplier agreement</span><i /><i /><i /><i /></div><div className="document-details"><span className="sample-label">KEY DETAILS</span><div><span>Renewal</span><strong>March 1</strong></div><div><span>Notice period</span><strong>30 days</strong></div><div><span>Payment terms</span><strong>Net 30</strong></div><span className="document-review"><Check size={14} /> Ready for review</span></div></div>
    </div>
  );
}

function MarketplacePreview() {
  return (
    <div className="concept-window marketplace-concept">
      <div className="concept-toolbar"><span><Network size={19} /> Talent match</span><span className="concept-online">Example results</span></div>
      <div className="concept-search"><Search size={16} /> AI model evaluation experts</div>
      <div className="concept-talent"><span className="talent-avatar"><MessageSquare size={19} /></span><div><strong>Language specialist</strong><span>Writing · Evaluation · Linguistics</span></div><span className="talent-match"><Check size={13} /> Skills match</span></div>
      <div className="concept-talent"><span className="talent-avatar talent-code"><FileText size={19} /></span><div><strong>Technical reviewer</strong><span>Python · Reasoning · QA</span></div><span className="talent-match"><Check size={13} /> Skills match</span></div>
    </div>
  );
}

export default function ProductIdeas({ onChooseService }: { onChooseService: (service: string) => void }) {
  const [activeIdea, setActiveIdea] = useState(0);
  const idea = ideas[activeIdea];

  return (
    <section className="section product-section" id="product-ideas">
      <div className="shell">
        <div className="section-heading"><div><div className="eyebrow section-eyebrow"><span /> APPLICATION &amp; MARKETPLACE CONCEPTS</div><h2>From AI ideas<br />to real products.</h2></div><p>Explore a few of the intelligent software and digital platform concepts we&apos;re interested in developing.</p></div>
        <div className="product-tabs" aria-label="Explore product concepts">
          {ideas.map((item, index) => { const Icon = item.icon; return <button key={item.name} type="button" className={activeIdea === index ? 'product-tab product-tab-active' : 'product-tab'} aria-pressed={activeIdea === index} onClick={() => setActiveIdea(index)}><Icon size={19} strokeWidth={1.7} /> {item.name}</button>; })}
        </div>
        <div className="product-panel">
          <div className="product-copy"><h3>{idea.title}</h3><p>{idea.description}</p><ul>{idea.features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}</ul><a href="#contact" className="text-link" onClick={() => onChooseService(idea.service)}>Discuss this idea <ArrowUpRight size={17} /></a></div>
          <div className="product-preview"><span className="preview-caption">ILLUSTRATIVE PRODUCT CONCEPT</span>{activeIdea === 0 ? <AssistantPreview /> : activeIdea === 1 ? <DocumentPreview /> : <MarketplacePreview />}</div>
        </div>
      </div>
    </section>
  );
}
