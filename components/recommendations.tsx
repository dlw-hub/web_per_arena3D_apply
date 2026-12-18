import { Code2, Globe2, Layers3, Mic, Newspaper, Star, Users } from 'lucide-react';
import Image from 'next/image';

const examples = [
  { name: 'Maya Chen', role: 'AI Data Specialist', avatar: '/avatars/maya-chen.webp', rating: 4.5, quote: 'Darren brings a thoughtful approach to evaluating AI responses, with clear criteria and attention to the details that matter.' },
  { name: 'Alex Rivera', role: 'Software Engineer', avatar: '/avatars/alex-rivera.webp', rating: 5, quote: 'From discussing technical ideas to developing working prototypes, Darren is curious, focused, and practical in his approach.' },
  { name: 'Priya Mehta', role: 'Product Designer', avatar: '/avatars/priya-mehta.webp', rating: 4.5, quote: 'Darren has a knack for connecting AI capabilities with genuine user needs and turning concepts into useful product experiences.' },
  { name: 'Daniel Park', role: 'Machine Learning Engineer', avatar: '/avatars/daniel-park.webp', rating: 4, quote: 'Working through complex problems with Darren feels collaborative. He communicates his reasoning and stays open to new ideas.' },
  { name: 'Sofia Martinez', role: 'Full-Stack Developer', avatar: '/avatars/sofia-martinez.webp', rating: 5, quote: 'Darren pays attention to both the quality of the implementation and the experience of the people who will use it.' },
  { name: 'Jordan Ellis', role: 'Technical Community Lead', avatar: '/avatars/jordan-ellis.webp', rating: 4.5, quote: 'His enthusiasm for software engineering and emerging AI technology makes conversations engaging, informative, and forward-looking.' },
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
          <p>Illustrative recommendations, fictional collaborator profiles, and sample recognition placements.</p>
        </div>

        <div className="recommendation-grid">
          {examples.map((example) => (
            <figure className="recommendation-card" key={example.name}>
              <div className="recommendation-top"><div className="recommendation-stars" role="img" aria-label={`Illustrative rating: ${example.rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <span key={index} className="recommendation-star" aria-hidden="true"><Star size={16} strokeWidth={1.2} className="recommendation-star-outline" /><span className="recommendation-star-fill" style={{ width: `${Math.max(0, Math.min(1, example.rating - index)) * 100}%` }}><Star size={16} fill="currentColor" strokeWidth={1.2} /></span></span>)}</div></div>
              <blockquote>&ldquo;{example.quote}&rdquo;</blockquote>
              <figcaption><Image className="recommendation-avatar" src={example.avatar} alt="" width={48} height={48} /><div><strong>{example.name}</strong><span>{example.role}</span></div></figcaption>
            </figure>
          ))}
        </div>

        <div className="featured-section" aria-labelledby="featured-title">
          <h3 id="featured-title">Featured on</h3>
          <div className="featured-badges">
            {featureExamples.map((feature) => { const Icon = feature.icon; return <div className="featured-badge" key={feature.name}><Icon size={23} strokeWidth={1.65} aria-hidden="true" /><strong>{feature.name}</strong></div>; })}
          </div>
        </div>
      </div>
    </section>
  );
}
