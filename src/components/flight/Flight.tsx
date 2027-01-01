'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, List, Pause, Play, X } from 'lucide-react';
import { Component, ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { efficiencyAtEight } from '@/lib/airfoils';
import { chapters, ease, Motion } from './story';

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

function Story({ index }: { index: number }) {
  const c = chapters[index];
  return (
    <article className={'beat beat-' + c.id} id={c.id} aria-label={c.label}>
      <div className="still">
        <Image
          src={c.photo}
          alt={c.alt}
          fill
          priority={!index}
          sizes={index ? '(max-width: 800px) 95vw, 48vw' : '100vw'}
        />
      </div>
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
      let off = false;
      try {
        off = localStorage.getItem('flightMotion') === 'off';
      } catch {}
      if (media.matches || lowData || off || compact.matches) {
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
    let disposed = false,
      kill = () => {};
    let current = -1,
      requested = false;
    function paint(p: number) {
      state.progress = p;
      if (p > 3 && !requested) {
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
      stage.style.setProperty('--visible', String(alpha));
      beats[i].toggleAttribute('inert', alpha < 0.1);
      progress.style.transform = 'scaleX(' + p / 100 + ')';
      stage.style.setProperty('--iris', String(ease(p, 35.8, 37.7) - ease(p, 38.3, 40.5)));
      stage.style.setProperty(
        '--iris-scale',
        String(1 + (22 / 62) * (ease(p, 35.8, 38) - ease(p, 38, 40.5))),
      );
      stage.style.setProperty(
        '--streak',
        String(ease(p, 57, 59) - ease(p, 60, 63) + ease(p, 74, 76) - ease(p, 76, 78)),
      );
      stage.style.setProperty('--farewell', String(ease(p, 89.6, 92.9) * (1 - ease(p, 93, 95))));
      const photo =
        ease(p, 23, 24.6) * (1 - ease(p, 26.8, 27.9)) +
        ease(p, 53, 55) * (1 - ease(p, 57, 59)) +
        ease(p, 71, 73) * (1 - ease(p, 74, 76));
      stage.style.setProperty('--photo', String(photo));
      stage.style.setProperty('--assembly', String(ease(p, 26.8, 27.9) * (1 - ease(p, 30, 31))));
      stage.style.setProperty('--stress', String(ease(p, 85, 87)));
      stage.style.setProperty('--mesh', String(ease(p, 80, 82) * (1 - ease(p, 85, 87))));
      state.draw?.();
    }
    const measure = () =>
      paint(
        Math.max(
          0,
          Math.min(
            100,
            (100 * (73 - el.getBoundingClientRect().top)) /
              Math.max(1, el.offsetHeight - stage.offsetHeight),
          ),
        ),
      );
    measure();
    // Preserve the physical shot when the height of a viewport changes.
    let span = el.offsetHeight - stage.offsetHeight;
    const resize = () => {
      const nextSpan = el.offsetHeight - stage.offsetHeight;
      if (nextSpan === span) return;
      const start = el.getBoundingClientRect().top + window.scrollY - 73;
      const distance = window.scrollY - start;
      if (distance > 0 && distance < span) {
        window.scrollTo({ top: start + (distance * nextSpan) / span, behavior: 'instant' });
      }
      span = nextSpan;
      measure();
    };
    window.addEventListener('resize', resize);
    const hover = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && state.progress < 92) {
        state.pointer = e.clientX / window.innerWidth - 0.5;
        state.draw?.();
      }
    };
    stage.addEventListener('pointermove', hover);
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        // One playhead drives both HTML and WebGL. Smooth wheel ticks without
        // hijacking native scrolling, and bypass the lag for explicit jumps.
        const playhead = { position: state.progress };
        const animation = gsap.fromTo(
          playhead,
          { position: 0 },
          {
            position: 100,
            paused: true,
            immediateRender: false,
            ease: 'none',
            onUpdate: () => paint(playhead.position),
          },
        );
        const trigger = ScrollTrigger.create({
          animation,
          scrub: matchMedia('(pointer: coarse)').matches ? 0.28 : 0.46,
          trigger: el,
          start: 'top 73px',
          end: () => '+=' + (el.offsetHeight - stage.offsetHeight),
          onRefresh: measure,
        });
        syncScroll.current = () => {
          trigger.update();
          trigger.getTween()?.progress(1);
          animation.progress(trigger.progress);
          measure();
        };
        kill = () => {
          syncScroll.current = null;
          trigger.kill();
          animation.kill();
        };
        measure();
      })
      .catch(fail);
    return () => {
      disposed = true;
      kill();
      window.removeEventListener('resize', resize);
      stage.removeEventListener('pointermove', hover);
      beats.forEach((b) => {
        b.removeAttribute('inert');
        b.removeAttribute('aria-hidden');
      });
    };
  }, [playing, fail]);

  function switchMode() {
    const i = playing
      ? chapters.reduce((last, c, j) => (motion.current.progress >= c.start ? j : last), 0)
      : Math.max(
          0,
          chapters.reduce(
            (n, c, j) =>
              document.getElementById(c.id)!.getBoundingClientRect().top < innerHeight * 0.5 ? j : n,
            0,
          ),
        );
    try {
      localStorage.setItem('flightMotion', playing ? 'off' : 'on');
    } catch {}
    history.replaceState(null, '', '#' + chapters[i].id);
    setMode(playing ? 'still' : 'play');
    setMenu(false);
  }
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
              <Scene motion={motion.current} robot={robot} fail={fail} />
            </Boundary>
          </div>
        )}
        <div className="flight-tools">
          {mode !== 'failed' && mode !== 'starting' && (
            <button onClick={switchMode}>
              {playing ? <Pause size={13} /> : <Play size={13} />}
              {playing ? 'Motion off' : 'Enable 3D'}
            </button>
          )}
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              history.pushState(null, '', '#work');
              const el = document.getElementById('work')!;
              el.focus({ preventScroll: true });
              el.scrollIntoView({ behavior: 'instant' });
              syncScroll.current?.();
              setMenu(false);
            }}
          >
            Skip to projects <ArrowDown size={15} />
          </a>
        </div>
        <div className="flight-content">
          {chapters.map((c, i) => (
            <Story key={c.id} index={i} />
          ))}
        </div>
        {playing && (
          <>
            <div className="flight-iris" aria-hidden />
            <div className="flight-streak" aria-hidden />
            <div className="flight-field" aria-hidden>
              <Image
                alt=""
                src="/images/nasa-sli/Rocket-Being-Carried-To-Pad-Picture.png"
                fill
                sizes="75vw"
              />
            </div>
            <div className="flight-assembly" aria-hidden>
              <Image alt="" src="/images/nasa-sli/NoseCone-and-Camera-Assembly.png" fill sizes="42vw" />
            </div>
            <div className="flight-mesh" aria-hidden>
              <Image fill sizes="42vw" alt="" src="/images/young-dawgs/mesh-before-after.png" />
            </div>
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
            {active === 0 && (
              <a
                className="begin"
                href="#ranch"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(1);
                }}
              >
                <ArrowDown size={17} /> Scroll to explore
              </a>
            )}
            <div className="flight-progress" aria-hidden />
          </>
        )}
      </div>
    </div>
  );
}
