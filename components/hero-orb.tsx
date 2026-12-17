'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type OrbScene = ReturnType<typeof import('./orb-scene').createOrbScene>;

export default function HeroOrb() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<OrbScene | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPaused(motionPreference.matches);

    async function loadScene() {
      try {
        const { createOrbScene } = await import('./orb-scene');
        if (cancelled || !containerRef.current) return;
        sceneRef.current = createOrbScene(containerRef.current, motionPreference.matches, () => setReady(false));
        setReady(true);
      } catch (error) {
        if (!cancelled) {
          setReady(false);
          console.warn('The 3D orb could not initialize. Using the hero artwork.', error);
        }
      }
    }

    function updateMotionPreference() {
      setPaused(motionPreference.matches);
      sceneRef.current?.setPaused(motionPreference.matches);
    }

    motionPreference.addEventListener('change', updateMotionPreference);
    void loadScene();
    return () => {
      cancelled = true;
      motionPreference.removeEventListener('change', updateMotionPreference);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  function toggleRotation() {
    const nextPaused = !paused;
    setPaused(nextPaused);
    sceneRef.current?.setPaused(nextPaused);
  }

  return (
    <div className={`hero-art${ready ? ' hero-art-ready' : ''}`}>
      <div className="orb-view" ref={containerRef} />
      <div className="orb-fallback" aria-hidden="true"><Image src="/intelligence-orb.webp" alt="" fill preload sizes="(max-width: 800px) 100vw, 70vw" className="hero-image" /></div>
      <div className="art-fade" />
      {ready && <div className="orb-controls"><span className="orb-control-hint">Drag to rotate</span><button type="button" className="orb-playback" aria-label={paused ? 'Play rotation' : 'Pause rotation'} onClick={toggleRotation}>{paused ? <Play size={15} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}</button></div>}
    </div>
  );
}
