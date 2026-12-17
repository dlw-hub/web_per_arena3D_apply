import { ArrowUpRight, Braces, BrainCircuit, Code2, Layers3, ScanEye, Workflow } from 'lucide-react';

const models = [
  {
    name: 'GPT-6.3 Astra', provider: 'OpenAI · ChatGPT & Codex', icon: Braces,
    description: 'Advanced coding, research, visual design, and extended reasoning.',
    tags: ['Agentic coding', 'Multimodal'], color: 'astra',
    href: 'https://developers.openai.com/api/docs/models/gpt-6.3-astra',
  },
  {
    name: 'Claude Fable 5.2', provider: 'Anthropic', icon: BrainCircuit,
    description: 'Complex technical problems, software engineering, and professional knowledge work.',
    tags: ['Reasoning', 'Technical work'], color: 'claude',
    href: 'https://www.anthropic.com/claude-fable-and-mythos-5-2',
  },
  {
    name: 'Gemini 4 Carbon', provider: 'Google DeepMind', icon: Layers3,
    description: 'Long-running AI agent workflows, multimodal understanding, and scientific reasoning.',
    tags: ['Multimodal', 'AI agents'], color: 'gemini',
    href: 'https://deepmind.google/models/model-cards/gemini-4-carbon/',
  },
  {
    name: 'Gemini 4 Neon', provider: 'Google DeepMind', icon: Workflow,
    description: 'Efficient analytical reasoning and complex software or enterprise workflows.',
    tags: ['Coding', 'Enterprise AI'], color: 'gemini',
    href: 'https://deepmind.google/models/model-cards/gemini-4-neon/',
  },
  {
    name: 'DeepSeek V4.1 Flash', provider: 'DeepSeek', icon: ScanEye,
    description: 'Fast inference, visual understanding, and advanced problem-solving capabilities.',
    tags: ['Vision', 'Reasoning'], color: 'deepseek',
    href: 'https://api-docs.deepseek.com/updates/',
  },
  {
    name: 'Grok 4.7', provider: 'Grok', icon: Code2,
    description: 'Code generation, tool-driven tasks, and configurable reasoning.',
    tags: ['Code', 'Tool use'], color: 'grok',
    href: 'https://docs.grok.com/developers/models',
  },
];

export default function ModelLandscape() {
  return (
    <section className="model-landscape" id="ai-models" aria-labelledby="models-title">
      <div className="platforms-heading model-heading">
        <div><div className="eyebrow section-eyebrow"><span /> THE AI MODEL LANDSCAPE</div><h3 id="models-title">The intelligence shaping tomorrow.</h3></div>
        <div className="model-heading-description"><p>Explore current AI models that illustrate advances in software development, reasoning, and multimodal evaluation.</p><span className="model-date">Verified December 17, 2026</span></div>
      </div>
      <div className="models-grid">
        {models.map((model) => {
          const Icon = model.icon;
          return (
            <a className={`model-card model-${model.color}`} key={model.name} href={model.href} target="_blank" rel="noopener noreferrer">
              <div className="model-card-top"><span className="model-icon"><Icon size={23} strokeWidth={1.65} /></span><ArrowUpRight className="model-arrow" size={18} strokeWidth={1.7} aria-hidden="true" /></div>
              <span className="model-provider">{model.provider}</span>
              <h4>{model.name}</h4><p>{model.description}</p>
              <div className="model-tags">{model.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
