import Image from 'next/image';
import { Camera, Code2, Compass, Trophy } from 'lucide-react';

const hobbies = [
  { name: 'Exploring the outdoors', description: 'Finding fresh perspectives through new places, nature, and time by the water.', image: '/darren-coast.webp', alt: 'Darren photographed by the sea', icon: Compass, className: 'hobby-outdoors', sizes: '(max-width: 650px) 100vw, (max-width: 940px) 50vw, 40vw' },
  { name: 'Tennis', description: 'Staying active, practicing focus, and finding balance on the court.', image: '/hobby-tennis-cap.webp', alt: 'AI-generated portrait of Darren wearing a backwards cap and holding a tennis racket', icon: Trophy, className: 'hobby-tennis', sizes: '(max-width: 650px) 100vw, 35vw' },
  { name: 'Photography', description: 'Noticing light, details, and moments worth capturing.', image: '/hobby-photography-original.webp', alt: 'Darren holding a camera with a wide-angle lens outdoors', icon: Camera, className: 'hobby-photography', sizes: '(max-width: 650px) 100vw, 35vw' },
  { name: 'Creative coding', description: 'Exploring new tools, experimenting with code, and bringing small ideas to life.', image: '/hobby-coding-workspace.webp', alt: 'AI-generated portrait of Darren coding at an everyday indoor workspace inspired by his original photograph', icon: Code2, className: 'hobby-coding', sizes: '(max-width: 650px) 100vw, 55vw' },
];

export default function PersonalLife() {
  return (
    <section className="section hobbies-section" id="hobbies" aria-labelledby="hobbies-title">
      <div className="shell">
        <div className="section-heading"><div><div className="eyebrow section-eyebrow"><span /> BEYOND WORK</div><h2 id="hobbies-title">Life beyond<br />the screen.</h2></div><p>Technology is a big part of my life. Away from work, I enjoy staying active, exploring through a camera, and finding inspiration in the world around me.</p></div>
        <div className="hobby-grid">{hobbies.map((hobby) => {
          const Icon = hobby.icon;
          return (
            <figure className={`hobby-card ${hobby.className}`} key={hobby.name}>
              <Image src={hobby.image} alt={hobby.alt} fill sizes={hobby.sizes} className="hobby-image" />
              <div className="hobby-shade" aria-hidden="true" />
              <figcaption><span className="hobby-icon"><Icon size={22} strokeWidth={1.7} /></span><div><h3>{hobby.name}</h3><p>{hobby.description}</p></div></figcaption>
            </figure>
          );
        })}</div>
        <p className="hobby-image-note">Tennis and coding portraits are creative AI-generated images inspired by my photographs.</p>
      </div>
    </section>
  );
}
