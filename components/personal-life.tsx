import Image from 'next/image';
import { Bike, Camera, Basketball, Flag, Snowflake, Trophy } from 'lucide-react';

const hobbies = [
  { name: 'Cycling', description: 'Long rides along the river, at our own pace.', image: '/hobby-cycling.webp', alt: 'An Altivo member in a helmet standing with a road bike on a riverside path', icon: Bike, className: 'hobby-cycling', sizes: '(max-width: 650px) 100vw, 35vw' },
  { name: 'Tennis', description: 'Staying active, practicing focus, and finding balance on the court.', image: '/hobby-tennis-cap.webp', alt: 'An Altivo member wearing a backwards cap and holding a tennis racket', icon: Trophy, className: 'hobby-tennis', sizes: '(max-width: 650px) 100vw, 35vw' },
  { name: 'Photography', description: 'Noticing light, details, and moments worth capturing.', image: '/hobby-photography-original.webp', alt: 'An Altivo member holding a camera with a wide-angle lens outdoors', icon: Camera, className: 'hobby-photography', sizes: '(max-width: 650px) 100vw, 35vw' },
  { name: 'Basketball', description: 'Pickup games, quick passes, and a fist bump after a good play.', image: '/hobby-basketball.webp', alt: 'An Altivo member holding a basketball and sharing a fist bump on an outdoor court', icon: Basketball, className: 'hobby-basketball', sizes: '(max-width: 650px) 100vw, 35vw' },
  { name: 'Golf', description: 'Unhurried rounds and good company on the course.', image: '/hobby-golf.webp', alt: 'An Altivo member holding a golf club with three others on a golf course', icon: Flag, className: 'hobby-golf', sizes: '(max-width: 650px) 100vw, 35vw' },
  { name: 'Skiing', description: 'Cold air, mountain views, and time on the slopes with others.', image: '/hobby-skiing.webp', alt: 'An Altivo member in ski gear with three others on a snowy slope', icon: Snowflake, className: 'hobby-skiing', sizes: '(max-width: 650px) 100vw, 35vw' },
];

export default function PersonalLife() {
  return (
    <section className="section hobbies-section" id="hobbies" aria-labelledby="hobbies-title">
      <div className="shell">
        <div className="section-heading"><div><div className="eyebrow section-eyebrow"><span /> BEYOND WORK</div><h2 id="hobbies-title">Life beyond<br />the screen.</h2></div><p>Technology is a big part of our lives. Away from work, we enjoy staying active, exploring through a camera, and finding inspiration in the world around us.</p></div>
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
      </div>
    </section>
  );
}
