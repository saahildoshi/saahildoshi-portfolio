'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { Component, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Minus, Pause, Play, Plus, RotateCcw, RotateCw } from 'lucide-react';

const Scene = dynamic(() => import('./AssemblyScene'), { ssr: false });
const views = {
  rocket: [
    ['assembled', 'Vehicle', 'Project RANCH · Design review CAD'],
    ['exploded', 'Exploded', 'Separated for display · airframe, avionics and payload'],
    ['payload', 'My payload', 'Camera housing, nose cone and ACORN support structure'],
  ],
  robot: [
    ['assembled', 'Robot', 'Team 14682 · CAD assembly'],
    ['chassis', 'Chassis', 'The chassis carries the drive wheels and provides mounting points.'],
    ['intake', 'Intake', 'The front rollers collect pollen from the field.'],
    ['transfer', 'Transfer', 'The transfer moves pollen inward for staging.'],
  ],
};

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function AssemblyViewer({ kind, hero = false }: { kind: keyof typeof views; hero?: boolean }) {
  const [view, setView] = useState('assembled');
  const [spin, setSpin] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(false);
  const [supported, setSupported] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [angle, setAngle] = useState(0);
  const [reset, setReset] = useState(0);
  const container = useRef<HTMLDivElement>(null);
  const manual = useRef(false);
  const paused = useRef(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);
  const choices = views[kind];
  useEffect(() => {
    const element = container.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && desktop.matches) setActive(true);
      if (!entry.isIntersecting || reduce.matches) setSpin(false);
      else if (!paused.current) setSpin(true);
    });
    observer.observe(element);
    function update() {
      if (reduce.matches) setSpin(false);
      if (!hero || !desktop.matches || reduce.matches || manual.current) return;
      setView(element.getBoundingClientRect().top < -element.offsetHeight * 0.24 ? 'payload' : 'assembled');
    }
    reduce.addEventListener('change', update);
    if (hero) window.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      reduce.removeEventListener('change', update);
      window.removeEventListener('scroll', update);
    };
  }, [hero]);
  useEffect(() => {
    if (!active) return;
    const context = document.createElement('canvas').getContext('webgl2');
    if (!context) {
      setFailed(true);
      return;
    }
    context.getExtension('WEBGL_lose_context')?.loseContext();
    setSupported(true);
  }, [active]);
  function stop() {
    manual.current = true;
    paused.current = true;
    setSpin(false);
  }
  function restore() {
    stop();
    setZoom(1);
    setAngle(0);
    setView('assembled');
    setReset((n) => n + 1);
  }
  const tools = [
    {
      name: spin ? 'Pause rotation' : 'Play rotation',
      icon: spin ? Pause : Play,
      action: () => {
        manual.current = true;
        paused.current = spin;
        setSpin(!spin);
      },
    },
    {
      name: 'Rotate model',
      icon: RotateCw,
      action: () => {
        stop();
        setAngle((n) => n + Math.PI / 6);
      },
    },
    { name: 'Zoom out', icon: Minus, action: () => setZoom((n) => Math.max(0.65, n - 0.2)) },
    { name: 'Zoom in', icon: Plus, action: () => setZoom((n) => Math.min(2.4, n + 0.2)) },
    { name: 'Reset view', icon: RotateCcw, action: restore },
  ];
  return (
    <div
      ref={container}
      className="assembly"
      role="group"
      aria-label={kind === 'rocket' ? 'Project RANCH model' : 'BioBuzz robot model'}
    >
      {hero && (
        <div className="flex items-center justify-between gap-3 px-3 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-cyan-200">
          <span>NASA Student Launch</span>
          <span>4,274.8 ft · Apogee</span>
        </div>
      )}
      <div className="model-stage">
        <div className="orbit" aria-hidden />
        {(!ready || failed) && (
          <Image
            src={`/models/${kind}.webp`}
            alt={choices[0][2]}
            priority={hero}
            fill
            className="object-contain"
            sizes="(max-width: 767px) 100vw, 55vw"
          />
        )}
        {supported && !failed && (
          <SceneBoundary onFailure={onFailure}>
            <Scene
              kind={kind}
              view={view}
              spin={spin}
              zoom={zoom}
              angle={angle}
              reset={reset}
              onReady={onReady}
              onFailure={onFailure}
              onDrag={stop}
            />
          </SceneBoundary>
        )}
      </div>
      <div className="model-controls">
        <div className="flex flex-wrap justify-center gap-1">
          {!active && !failed && <button className="border-accentneongreen" onClick={() => setActive(true)}>Explore in 3D</button>}
          {active && !failed &&
            choices.map(([id, label]) => (
              <button
                key={id}
                aria-pressed={view === id}
                disabled={!ready}
                onClick={() => {
                  restore();
                  setView(id);
                }}
              >
                {label}
              </button>
            ))}
        </div>
        <p aria-live="polite" className="min-h-10 text-center font-mono text-xs leading-5 text-white/75">
          {failed ? choices[0][2] + ' · Static preview' : active && !ready ? 'Loading 3D model…' : choices.find((item) => item[0] === view)?.[2]}
        </p>
        {active && !failed && (
          <div className="flex justify-center gap-1">
            {tools.map(({ name, icon: Icon, action }) => (
              <button
                key={name.includes('rotation') ? 'spin' : name}
                title={name}
                aria-label={name}
                disabled={!ready}
                onClick={action}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
