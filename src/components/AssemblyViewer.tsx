'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { Component, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { MoveHorizontal, Minus, Pause, Play, Plus, RotateCcw, RotateCw } from 'lucide-react';

const Scene = dynamic(() => import('./AssemblyScene'), { ssr: false });
const views = {
  rocket: [
    ['assembled', 'Vehicle', 'Project RANCH · Design review CAD'],
    ['exploded', 'Exploded', 'Separated for display · airframe, avionics and payload'],
    ['payload', 'My payload', 'Camera housing, nose cone and ACORN support structure'],
  ],
  robot: [
    ['assembled', 'Robot', 'PEKKA · December 2026 team CAD'],
    [
      'descorer',
      'Flower-descorer',
      'My 7.5 in printed contact piece joins two Delrin arms driven by purchased servos.',
    ],
    ['intake', 'Intake', 'The rollers carry pollen into the robot.'],
    [
      'shooter',
      'Shooter',
      'Two 4-inch compliant wheels guide pollen along the ramp. The experimental weights are absent.',
    ],
    ['drivetrain', 'Drivetrain', 'Four drive modules sit at the corners of the chassis.'],
    ['electronics', 'Electronics', 'The mounting plate supports the control hub, expansion hub and battery.'],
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
  const [scan, setScan] = useState(56);
  const paused = useRef(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);
  const choices = views[kind];
  useEffect(() => {
    const element = container.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && desktop.matches && kind !== 'robot') setActive(true);
      if (!entry.isIntersecting || reduce.matches) setSpin(false);
      else if (!paused.current) setSpin(true);
    });
    observer.observe(element);
    function update() {
      if (reduce.matches) setSpin(false);
    }
    reduce.addEventListener('change', update);
    return () => {
      observer.disconnect();
      reduce.removeEventListener('change', update);
    };
  }, [kind]);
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
    paused.current = true;
    setSpin(false);
  }
  function restore() {
    stop();
    setScan(56);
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
  let caption = choices.find((item) => item[0] === view)?.[2];
  if (failed) caption = choices[0][2] + ' · Static preview';
  else if (active && !ready) caption = 'Loading 3D model…';
  else if (hero && ready && view === 'assembled')
    caption = 'Slide the line to see inside. Drag the rocket to rotate.';
  return (
    <div
      ref={container}
      className="assembly"
      role="group"
      aria-label={kind === 'rocket' ? 'Project RANCH model' : 'PEKKA robot model'}
    >
      <div className="model-stage">
        {!hero && <div className="orbit" aria-hidden />}
        {(!ready || failed) && (
          <Image
            src={hero ? '/models/ranch.webp' : `/models/${kind}.webp`}
            alt={choices[0][2]}
            priority={hero}
            fill
            className="object-contain"
            sizes={hero ? '100vw' : '(max-width: 767px) 100vw, 55vw'}
          />
        )}
        {supported && !failed && (
          <SceneBoundary onFailure={onFailure}>
            <Scene
              kind={kind}
              scan={hero ? scan : undefined}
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
        {hero && ready && !failed && (
          <label className="scan-handle">
            <span style={{ left: scan + '%' }}>
              <MoveHorizontal size={19} />
            </span>
            <input
              type="range"
              aria-label="Reveal the rocket wireframe"
              aria-valuetext={`${scan}% wireframe`}
              min={0}
              max={100}
              value={scan}
              onChange={(event) => setScan(Number(event.target.value))}
              style={{ clipPath: `inset(0 ${100 - scan}cqw 0 ${scan}cqw)` }}
            />
          </label>
        )}
      </div>
      <div className="model-controls">
        <div className="flex flex-wrap justify-center gap-1">
          {!active && !failed && (
            <button className="border-accentneongreen" onClick={() => setActive(true)}>
              Explore in 3D
            </button>
          )}
          {active &&
            !failed &&
            choices.map(([id, label]) => (
              <button
                key={id}
                aria-pressed={view === id}
                disabled={!ready}
                onClick={() => {
                  restore();
                  setView(id);
                  if (id === 'shooter') setAngle(Math.PI);
                  if (id === 'electronics') setAngle(Math.PI / 3);
                  if (id === 'descorer') setZoom(1.24);
                  if (id === 'payload') setScan(12);
                }}
              >
                {label}
              </button>
            ))}
        </div>
        <p aria-live="polite" className="min-h-10 text-center font-mono text-xs leading-5 text-white/75">
          {caption}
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
