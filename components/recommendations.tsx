import { Code2, Globe2, Layers3, Mic, Newspaper, Star, Users } from 'lucide-react';

const examples = [
  { role: 'AI training collaborator', quote: 'Darren brings a thoughtful approach to evaluating AI responses, with clear criteria and attention to the details that matter.' },
  { role: 'Software engineering peer', quote: 'From discussing technical ideas to developing working prototypes, Darren is curious, focused, and practical in his approach.' },
  { role: 'Product collaborator', quote: 'Darren has a knack for connecting AI capabilities with genuine user needs and turning concepts into useful product experiences.' },
  { role: 'Project teammate', quote: 'Working through complex problems with Darren feels collaborative. He communicates his reasoning and stays open to new ideas.' },
  { role: 'Code review partner', quote: 'Darren pays attention to both the quality of the implementation and the experience of the people who will use it.' },
  { role: 'Technical community peer', quote: 'His enthusiasm for software engineering and emerging AI technology makes conversations engaging, informative, and forward-looking.' },
];

const featureExamples = [
  { name: 'Developer community', icon: Users },
  { name: 'Project showcase', icon: Code2 },
  { name: 'Tech newsletter', icon: Newspaper },
  { name: 'AI community', icon: Layers3 },
  { name: 'Portfolio directory', icon: Globe2 },
  { name: 'Engineering event', icon: Mic },
];

export default function Recommendations() {
  return (
    <section className="section recommendations-section" id="recommendations" aria-labelledby="recommendations-title">
      <div className="shell">
        <div className="recommendations-heading">
          <div className="eyebrow section-eyebrow"><span /> RECOMMENDATIONS</div>
          <h2 id="recommendations-title">Voices from collaboration.</h2>
          <p>Sample recommendations showing how feedback from teammates, developers, and collaborators can be presented.</p>
        </div>

        <div className="recommendation-grid">
          {examples.map((example) => (
            <figure className="recommendation-card" key={example.role}>
              <div className="recommendation-top"><div className="recommendation-stars" role="img" aria-label="Example rating: 5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={16} fill="currentColor" strokeWidth={1.2} aria-hidden="true" />)}</div><span className="recommendation-example">EXAMPLE</span></div>
              <blockquote>&ldquo;{example.quote}&rdquo;</blockquote>
              <figcaption><span className="recommendation-avatar" aria-hidden="true"><Users size={17} strokeWidth={1.7} /></span><div><strong>{example.role}</strong><span>Illustrative testimonial</span></div></figcaption>
            </figure>
          ))}
        </div>

        <div className="featured-section" aria-labelledby="featured-title">
          <h3 id="featured-title">Featured on</h3>
          <p>Example recognition placements</p>
          <div className="featured-badges">
            {featureExamples.map((feature) => { const Icon = feature.icon; return <div className="featured-badge" key={feature.name}><Icon size={23} strokeWidth={1.65} aria-hidden="true" /><div><span>EXAMPLE FEATURE</span><strong>{feature.name}</strong></div></div>; })}
          </div>
        </div>
      </div>
    </section>
  );
}
