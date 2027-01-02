'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, List, X } from 'lucide-react';
import { Component, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { efficiencyAtEight } from '@/lib/airfoils';
import { autoProgress, chapters, ease, Motion } from './story';

const Scene = dynamic(() => import('./Scene'), { ssr: false });
class Boundary extends Component<{ children: ReactNode; fail: () => void }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() {
    return { broken: true };
  }
  componentDidCatch() {
    this.props.fail();
  }
  render() {
    return this.state.broken ? null : this.props.children;
  }
}

function Ratios() {
  const { predicted, measured } = efficiencyAtEight[0];
  return (
    <div className="flight-bars">
      {[
        ['Predicted', predicted],
        ['Measured', measured],
      ].map(([name, value]) => (
        <div key={name}>
          <span>{name}</span>
          <i style={{ width: (Number(value) / predicted) * 100 + '%' }} />
          <b>{value}</b>
        </div>
      ))}
    </div>
  );
}

function Story({ index, playing }: { index: number; playing: boolean }) {
  const c = chapters[index];
  return (
    <article className={'beat beat-' + c.id} id={c.id} aria-label={c.label}>
      {(!playing || c.id === 'intro' || c.id === 'saahil') && (
        <div className="still">
          <Image
            src={c.photo}
            alt={c.alt}
            fill
            priority={!index}
            sizes={index ? '(max-width: 800px) 95vw, 48vw' : '100vw'}
          />
        </div>
      )}
      {c.id === 'intro' ? (
        <div className="byline">
          <h1>Saahil Doshi</h1>
          <p>Aerospace Engineering</p>
          <Link href="/about">Oconee County High School · Class of 2027</Link>
        </div>
      ) : (
        <div className="script">
          <span className="eyebrow">
            0{index + 1} &nbsp; / &nbsp; {c.label}
          </span>
          <h2>{c.title}</h2>
          <p>{c.text}</p>
          {'result' in c && <strong>{c.result}</strong>}
          {c.id === 'wind' && <Ratios />}
          {'note' in c && <small>{c.note}</small>}
          <div className="flight-links-row">
            <Link href={c.link}>
              {c.action} <ArrowUpRight size={17} />
            </Link>
            {c.id === 'saahil' && (
              <>
                <Link href="/about">About</Link>
                <a href="/Saahil-Doshi-Resume.pdf">Résumé</a>
                <a href="https://www.linkedin.com/in/saahil-doshi/">LinkedIn</a>
                <Link href="/projects">All projects</Link>
              </>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export function Flight() {
  const root = useRef<HTMLDivElement>(null);
  const motion = useRef<Motion>({ progress: 0, pointer: 0 });
  const [mode, setMode] = useState<'starting' | 'play' | 'still' | 'failed'>('starting');
  const manual = useRef(false);
  const syncScroll = useRef<(() => void) | null>(null);
  const [active, setActive] = useState(0);
  const [robot, setRobot] = useState(false);
  const [menu, setMenu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const playing = mode === 'play';
  const fail = useCallback(() => {
    const p = motion.current.progress;
    const idx = chapters.reduce((last, c, i) => (p >= c.start ? i : last), 0);
    if (p > 0 && p < 100) history.replaceState(null, '', '#' + chapters[idx].id);
    setMode('failed');
  }, []);
  const navigate = useCallback((i: number, hash = true) => {
    const el = root.current!;
    manual.current = true;
    setMenu(false);
    if (hash) history.pushState(null, '', '#' + chapters[i].id);
    if (!el.classList.contains('cinema')) {
      document.getElementById(chapters[i].id)?.scrollIntoView({ behavior: 'instant' });
      return;
    }
    const stage = el.querySelector<HTMLElement>('.flight-stage')!;
    window.scrollTo({
      top:
        window.scrollY +
        el.getBoundingClientRect().top -
        73 +
        ((el.offsetHeight - stage.offsetHeight) * chapters[i].stop) / 100,
      behavior: 'instant',
    });
    syncScroll.current?.();
  }, []);

  useEffect(() => {
    const compact = matchMedia('(max-height: 460px), (max-width: 300px)');
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const lowData = (navigator as Navigator & { connection?: { saveData: boolean } }).connection
      ?.saveData;
    const update = () => {
      if (media.matches || lowData || compact.matches) {
        manual.current = true;
        setMode('still');
        return;
      }
      const test = document.createElement('canvas').getContext('webgl2');
      if (!test) {
        fail();
        return;
      }
      test.getExtension('WEBGL_lose_context')?.loseContext();
      setMode('play');
    };
    update();
    media.addEventListener('change', update);
    compact.addEventListener('change', update);
    return () => {
      media.removeEventListener('change', update);
      compact.removeEventListener('change', update);
    };
  }, [fail]);

  useEffect(() => {
    if (mode === 'starting') return;
    const anchor = () => {
      if (location.hash) manual.current = true;
      const i = chapters.findIndex((c) => '#' + c.id === location.hash);
      if (i >= 0) navigate(i, false);
      else if (location.hash === '#work')
        document.getElementById('work')?.scrollIntoView({ behavior: 'instant' });
    };
    const frame = requestAnimationFrame(anchor);
    window.addEventListener('hashchange', anchor);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', anchor);
    };
  }, [mode, navigate]);

  useEffect(() => {
    if (!playing) return;
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>('.flight-stage')!;
    const progress = stage.querySelector<HTMLElement>('.flight-progress')!;
    const beats = Array.from(el.querySelectorAll<HTMLElement>('.beat'));
    const state = motion.current;
    const iris = stage.querySelector<HTMLElement>('.flight-iris')!;
    const streak = stage.querySelector<HTMLElement>('.flight-streak')!;
    const prompt = stage.querySelector<HTMLElement>('.begin')!;
    state.callout = stage.querySelector<HTMLElement>('.mount-label')!;
    const coarse = matchMedia('(pointer: coarse)').matches;
    let target = 0,
      velocity = 0;
    let current = -1,
      requested = false;
    function paint(p: number) {
      state.progress = p;
      if (p > 3 && p < 60 && !requested) {
        requested = true;
        setRobot(true);
      }
      let i = 0;
      for (let j = 1; j < chapters.length; j++) if (p >= chapters[j].start) i = j;
      if (i !== current) {
        current = i;
        setActive(i);
        beats.forEach((node, j) => {
          node.toggleAttribute('inert', i !== j);
          node.setAttribute('aria-hidden', String(i !== j));
        });
      }
      const start = [0, 14, 31, 43, 61, 77, 92][i],
        end = [9, 31, 37, 59, 76, 91, 104][i];
      const alpha = (i === 0 ? 1 : ease(p, start, start + 1.6)) * (1 - ease(p, end - 2, end));
      beats[i].style.opacity = String(alpha);
      if (i === 0) {
        prompt.style.opacity = String(1 - ease(p, 0.3, 2.4));
      }
      if (i === 4) beats[i].style.setProperty('--visible', String(alpha));
      beats[i].toggleAttribute('inert', alpha < 0.1);
      progress.style.transform = 'scaleX(' + p / 100 + ')';
      iris.style.opacity = String(ease(p, 35.8, 37.7) - ease(p, 38.3, 40.5));
      iris.style.transform =
        'translate(-50%, -50%) scale(' + (1 + (22 / 62) * (ease(p, 35.8, 38) - ease(p, 38, 40.5))) + ')';
      streak.style.opacity = String(
        ease(p, 57, 59.9) - ease(p, 60, 63) + ease(p, 74, 76) - ease(p, 76, 78),
      );
    }

    // Keep the browser's scroll position aligned with the camera throughout autoplay.
    let span = Math.max(1, el.offsetHeight - stage.offsetHeight);
    let origin = el.getBoundingClientRect().top + window.scrollY - 73;
    const position = () => Math.max(0, Math.min(100, ((window.scrollY - origin) * 100) / span));
    let expectedY = window.scrollY;
    const takeOver = () => {
      manual.current = true;
    };
    if (location.hash || window.scrollY > 0) takeOver();
    const keyDown = (event: KeyboardEvent) => {
      const keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Escape', 'Tab'];
      if (keys.includes(event.key)) takeOver();
    };
    const resumeVisible = () => {
      if (!document.hidden && !manual.current) state.draw?.();
    };
    const sync = () => {
      target = position();
      velocity = 0;
      paint(target);
      state.draw?.();
    };
    const scroll = () => {
      if (!manual.current) {
        if (window.scrollY === expectedY) return;
        takeOver();
      }
      const next = position();
      if (target === next) return;
      target = next;
      if (state.draw) state.draw();
      else sync();
    };
    state.advance = (delta, ready) => {
      // Catch a scrollbar drag or restored position even before its scroll event arrives.
      if (!manual.current && window.scrollY !== expectedY) scroll();
      if (!manual.current) {
        if (document.hidden || !ready) return false;
        target = autoProgress(target, delta);
        window.scrollTo({ top: origin + (target / 100) * span, behavior: 'instant' });
        expectedY = window.scrollY; // Browsers round to different pixel grids.
        paint(target);
        if (target === 100) takeOver();
        return !manual.current;
      }
      // Manual scrolling uses a critically damped spring in either direction.
      const offset = state.progress - target;
      if (!offset && !velocity) return false;
      // Ignore idle time on the first demand frame and avoid overshoot on reversal.
      const dt = delta > 0.08 ? 1 / 60 : Math.min(delta, 0.04);
      const rate = coarse ? 72 : 56;
      if (velocity * offset > 0) velocity = 0;
      const v = velocity + rate * offset;
      const decay = Math.exp(-rate * dt);
      const remaining = (offset + v * dt) * decay;
      if (remaining * offset <= 0 || Math.abs(remaining) * span < 5) {
        velocity = 0;
        paint(target);
        return false;
      }
      velocity = (velocity - rate * v * dt) * decay;
      paint(target + remaining);
      return true;
    };
    syncScroll.current = sync;
    sync();
    const listeners = new AbortController();
    const options = { passive: true, capture: true, signal: listeners.signal };
    for (const input of ['wheel', 'touchstart', 'pointerdown', 'focusin']) {
      window.addEventListener(input, takeOver, options);
    }
    window.addEventListener('keydown', keyDown, options);
    document.addEventListener('visibilitychange', resumeVisible, options);
    window.addEventListener('scroll', scroll, { passive: true });
    const resize = () => {
      const nextSpan = Math.max(1, el.offsetHeight - stage.offsetHeight);
      const distance = window.scrollY - origin;
      origin = el.getBoundingClientRect().top + window.scrollY - 73;
      if (nextSpan === span) {
        scroll();
        return;
      }
      if (distance > 0 && distance < span) {
        window.scrollTo({ top: origin + (distance * nextSpan) / span, behavior: 'instant' });
        expectedY = window.scrollY;
      }
      span = nextSpan;
      sync();
    };
    window.addEventListener('resize', resize);
    window.addEventListener('pageshow', sync);
    const hover = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && state.progress < 92) {
        state.pointer = e.clientX / window.innerWidth - 0.5;
        state.draw?.();
      }
    };
    stage.addEventListener('pointermove', hover);
    return () => {
      listeners.abort();
      syncScroll.current = null;
      state.advance = undefined;
      state.callout = undefined;
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pageshow', sync);
      stage.removeEventListener('pointermove', hover);
      beats.forEach((b) => {
        b.style.removeProperty('opacity');
        b.style.removeProperty('--visible');
        b.removeAttribute('inert');
        b.removeAttribute('aria-hidden');
      });
    };
  }, [playing]);

  return (
    <div
      ref={root}
      className={'flight ' + (playing ? 'cinema' : mode)}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && menu) {
          setMenu(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="flight-stage">
        {playing && (
          <div className="flight-surface" aria-hidden>
            <Boundary fail={fail}>
              <Scene motion={motion.current} robot={robot} specimen={robot || active === 5} fail={fail} />
            </Boundary>
          </div>
        )}
        <div className="flight-content">
          {chapters.map((c, i) => (
            <Story key={c.id} index={i} playing={playing} />
          ))}
        </div>
        {playing && (
          <>
            <div className="flight-iris" aria-hidden />
            <div className="flight-streak" aria-hidden />
            <div className="track-note" aria-hidden>
              {
                [
                  'Project RANCH · NASA Student Launch',
                  'RANCH / Design review CAD',
                  'Camera mount / Detail',
                  'PEKKA / Team 14682',
                  'Airflow illustration',
                  'Young Dawgs / Run 001',
                  '',
                ][active]
              }
            </div>
            <nav aria-label="Flight chapters" className={'chapters ' + (menu ? 'menu-open' : '')}>
              <button ref={toggle} aria-expanded={menu} onClick={() => setMenu(!menu)}>
                {menu ? <X size={16} /> : <List size={16} />} 0{active + 1} / 07
              </button>
              <div>
                {chapters.map((c, i) => (
                  <a
                    key={c.id}
                    href={'#' + c.id}
                    aria-label={c.label}
                    aria-current={active === i ? 'step' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(i);
                      if (menu) toggle.current?.focus();
                    }}
                  >
                    <span>{c.label}</span>0{i + 1}
                  </a>
                ))}
              </div>
            </nav>
            <div className="mount-label" aria-hidden>
              <svg width="126" height="100" viewBox="0 0 126 100" fill="none">
                <path d="M116 9V50L74 92H0" />
                <path d="M116 9V104L87 133H44" />
                <circle cx="116" cy="9" r="7" />
                <circle cx="116" cy="9" r="2.5" />
              </svg>
              <span>360° camera mount</span>
            </div>
            <div className="begin" aria-hidden hidden={active !== 0}>
              <ArrowDown size={17} /> Scroll to explore
            </div>
            <div className="flight-progress" aria-hidden />
          </>
        )}
      </div>
    </div>
  );
}
