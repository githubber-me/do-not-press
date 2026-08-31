'use client';

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';

type Stage = {
  phase: string;
  eyebrow: string;
  lead: string;
  emphasis: string;
  detail: string;
  action: string;
  system: string;
};

const STAGES: Stage[] = [
  {
    phase: 'SYSTEM IDLE',
    eyebrow: 'UNAUTHORIZED INTERACTION DEVICE',
    lead: 'Whatever happens,',
    emphasis: 'do not press it.',
    detail: 'This mechanism is retired, disconnected, and absolutely not listening.',
    action: 'DO NOT PRESS',
    system: 'Containment nominal. Curiosity level: acceptable.',
  },
  {
    phase: 'ACT I · AUTHORITY',
    eyebrow: 'DIRECTIVE VIOLATION RECORDED',
    lead: 'That was your',
    emphasis: 'only free warning.',
    detail: 'The button now knows what kind of person you are.',
    action: 'PRESS IT AGAIN',
    system: 'Operator trust revoked. Politeness module offline.',
  },
  {
    phase: 'ACT II · GRAVITY',
    eyebrow: 'LOCAL PHYSICS UNSUBSCRIBED',
    lead: 'Up is no longer',
    emphasis: 'under warranty.',
    detail: 'Loose interface elements may drift toward a less responsible universe.',
    action: 'MAKE IT WORSE',
    system: 'Gravity: optional. Insurance: denied.',
  },
  {
    phase: 'ACT III · MULTIPLICITY',
    eyebrow: 'POINTER ANOMALY DETECTED',
    lead: 'Your cursor has',
    emphasis: 'developed followers.',
    detail: 'Please avoid sudden movements. They are young and easily encouraged.',
    action: 'ENCOURAGE THEM',
    system: 'One operator detected. Several opinions detected.',
  },
  {
    phase: 'ACT IV · BROADCAST',
    eyebrow: 'EMERGENCY CHANNEL OVERRIDE',
    lead: 'This is not a test.',
    emphasis: 'It is much worse.',
    detail: 'Every screen in the facility is now showing your browser history of bad decisions.',
    action: 'IGNORE BROADCAST',
    system: 'Attention all realities: we found the operator.',
  },
  {
    phase: 'ACT V · EVENT HORIZON',
    eyebrow: 'CONTAINMENT HAS LEFT THE CHAT',
    lead: 'The page has begun',
    emphasis: 'eating itself.',
    detail: 'Do not feed the singularity. It has already had several navigation elements.',
    action: 'FEED IT',
    system: 'Mass increasing. Common sense decreasing.',
  },
  {
    phase: 'ACT VI · CONSUMPTION',
    eyebrow: 'REALITY CHECKSUM: 0%',
    lead: 'Congratulations.',
    emphasis: 'You found the bottom.',
    detail: 'There is one final button down here. Statistically, you will press it.',
    action: 'FINISH IT',
    system: 'No system remains to report system status.',
  },
  {
    phase: 'ACT VII · REVERSAL',
    eyebrow: 'TEMPORAL ALIBI GENERATED',
    lead: 'You were',
    emphasis: 'never here.',
    detail: 'The incident has been reversed. Your judgment has not.',
    action: 'MAKE THE SAME MISTAKE',
    system: 'Timeline restored with one tiny, embarrassing crack.',
  },
];

const ACT_LABELS = ['AUTHORITY', 'GRAVITY', 'MULTIPLY', 'BROADCAST', 'HORIZON', 'VOID', 'REWIND'];

const DEBRIS = Array.from({ length: 18 }, (_, index) => ({
  x: (index * 47 + 9) % 100,
  y: (index * 29 + 13) % 92,
  rotation: (index * 83) % 180,
  delay: (index % 7) * -0.43,
  size: 4 + ((index * 7) % 13),
}));

type Particle = {
  x: number;
  y: number;
  previousX: number;
  previousY: number;
  velocityX: number;
  velocityY: number;
  radius: number;
  hue: number;
  seed: number;
};

function ChaosCanvas({ stage }: { stage: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef(stage);
  const redrawRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    stageRef.current = stage;
    redrawRef.current();
  }, [stage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];
    let frame = 0;
    let animationFrame = 0;

    const makeParticles = () => {
      const count = Math.min(width < 640 ? 54 : 108, Math.floor((width * height) / 9000));
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        previousX: Math.random() * width,
        previousY: Math.random() * height,
        velocityX: (Math.random() - 0.5) * 0.35,
        velocityY: (Math.random() - 0.5) * 0.35,
        radius: 0.45 + Math.random() * 1.65,
        hue: 18 + Math.random() * 28,
        seed: index * 0.731 + Math.random(),
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      makeParticles();
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const draw = () => {
      const currentStage = stageRef.current;
      context.clearRect(0, 0, width, height);

      if (document.hidden) {
        if (!reduceMotion) animationFrame = window.requestAnimationFrame(draw);
        return;
      }

      const centerX = width / 2;
      const centerY = height * (width < 760 ? 0.61 : 0.56);
      frame += reduceMotion ? 0.08 : 1;

      particles.forEach((particle) => {
        particle.previousX = particle.x;
        particle.previousY = particle.y;

        if (currentStage < 2) {
          particle.velocityY -= 0.0015;
          particle.velocityX += Math.sin(frame * 0.005 + particle.seed) * 0.0008;
        } else if (currentStage === 2) {
          particle.velocityY -= 0.012;
          particle.velocityX += Math.sin(frame * 0.014 + particle.seed) * 0.018;
        } else if (currentStage < 5) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distance = Math.max(70, Math.hypot(dx, dy));
          const pull = currentStage === 4 ? 0.72 : 0.46;
          particle.velocityX += (dx / distance) * pull * 0.035;
          particle.velocityY += (dy / distance) * pull * 0.035;
        } else if (currentStage < 7) {
          const dx = centerX - particle.x;
          const dy = centerY - particle.y;
          const distance = Math.max(30, Math.hypot(dx, dy));
          const pull = currentStage === 6 ? 0.19 : 0.095;
          particle.velocityX += (dx / distance) * pull + (-dy / distance) * 0.055;
          particle.velocityY += (dy / distance) * pull + (dx / distance) * 0.055;
          if (distance < 36) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.max(width, height) * 0.58;
            particle.x = centerX + Math.cos(angle) * radius;
            particle.y = centerY + Math.sin(angle) * radius;
          }
        } else {
          const dx = particle.x - centerX;
          const dy = particle.y - centerY;
          const distance = Math.max(24, Math.hypot(dx, dy));
          particle.velocityX += (dx / distance) * 0.16;
          particle.velocityY += (dy / distance) * 0.16;
        }

        particle.velocityX *= currentStage >= 5 ? 0.993 : 0.978;
        particle.velocityY *= currentStage >= 5 ? 0.993 : 0.978;
        particle.x += particle.velocityX * (reduceMotion ? 0.12 : 1);
        particle.y += particle.velocityY * (reduceMotion ? 0.12 : 1);

        if (currentStage < 5) {
          if (particle.x < -12) particle.x = width + 12;
          if (particle.x > width + 12) particle.x = -12;
          if (particle.y < -12) particle.y = height + 12;
          if (particle.y > height + 12) particle.y = -12;
        }

        const hue = currentStage >= 5 ? 6 : currentStage >= 3 ? particle.hue : 42;
        const alpha = currentStage === 0 ? 0.24 : Math.min(0.82, 0.25 + currentStage * 0.1);
        context.beginPath();
        context.moveTo(particle.previousX, particle.previousY);
        context.lineTo(particle.x, particle.y);
        context.strokeStyle = `hsla(${hue}, 96%, 66%, ${alpha * 0.48})`;
        context.lineWidth = particle.radius * (currentStage >= 5 ? 1.5 : 0.75);
        context.stroke();
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `hsla(${hue}, 100%, 72%, ${alpha})`;
        context.fill();
      });

      if (!reduceMotion) animationFrame = window.requestAnimationFrame(draw);
    };

    const onVisibilityChange = () => {
      if (reduceMotion && !document.hidden) draw();
    };

    const onResize = () => {
      resize();
      if (reduceMotion) draw();
    };

    resize();
    redrawRef.current = reduceMotion ? draw : () => undefined;
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (reduceMotion) draw();
    else animationFrame = window.requestAnimationFrame(draw);

    return () => {
      redrawRef.current = () => undefined;
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="chaos-canvas" aria-hidden="true" />;
}

function playSound(stage: number, audioContextRef: React.MutableRefObject<AudioContext | null>) {
  const context = audioContextRef.current ?? new AudioContext();
  audioContextRef.current = context;
  void context.resume().catch(() => undefined);

  const now = context.currentTime;
  const master = context.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(stage >= 5 ? 0.24 : 0.16, now + 0.015);
  master.gain.exponentialRampToValueAtTime(0.0001, now + (stage === 7 ? 1.6 : 0.8));
  master.connect(context.destination);

  const notes = [54, 82, 111, 148, 74, 42, 31, 196];
  const voices = stage >= 4 ? 3 : 2;

  for (let index = 0; index < voices; index += 1) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = index === 0 ? 'sawtooth' : index === 1 ? 'square' : 'sine';
    const startFrequency = notes[stage] * (index + 1);
    oscillator.frequency.setValueAtTime(startFrequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(
      Math.max(22, stage === 7 ? startFrequency * 3.2 : startFrequency * 0.42),
      now + (stage === 7 ? 1.35 : 0.62),
    );
    gain.gain.setValueAtTime(index === 0 ? 0.38 : 0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (stage === 7 ? 1.5 : 0.7));
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start(now + index * 0.018);
    oscillator.stop(now + (stage === 7 ? 1.55 : 0.76));
  }

  const noiseLength = Math.floor(context.sampleRate * 0.16);
  const noiseBuffer = context.createBuffer(1, noiseLength, context.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let index = 0; index < noiseLength; index += 1) {
    noiseData[index] = (Math.random() * 2 - 1) * (1 - index / noiseLength);
  }
  const noise = context.createBufferSource();
  const noiseFilter = context.createBiquadFilter();
  noise.buffer = noiseBuffer;
  noiseFilter.type = 'lowpass';
  noiseFilter.frequency.value = 900 + stage * 320;
  noise.connect(noiseFilter);
  noiseFilter.connect(master);
  noise.start(now);
}

export default function Home() {
  const [stage, setStage] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const current = STAGES[stage];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && stage !== 0) setStage(0);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stage]);

  const advance = () => {
    const nextStage = stage === STAGES.length - 1 ? 0 : stage + 1;
    setBurstKey((value) => value + 1);
    setStage(nextStage);
    if (soundOn) {
      try {
        playSound(nextStage, audioContextRef);
      } catch {
        setSoundOn(false);
      }
    }
    try {
      if ('vibrate' in navigator) navigator.vibrate(nextStage >= 5 ? [25, 35, 55] : 18);
    } catch {
      // Haptics are an enhancement; the incident must continue without them.
    }
  };

  const updatePointer = (event: React.PointerEvent<HTMLElement>) => {
    const target = event.currentTarget;
    target.style.setProperty('--pointer-x', `${event.clientX}px`);
    target.style.setProperty('--pointer-y', `${event.clientY}px`);
  };

  return (
    <main
      className="catastrophe"
      data-stage={stage}
      onPointerMove={updatePointer}
      style={{ '--stage': stage } as CSSProperties}
    >
      <ChaosCanvas stage={stage} />
      <div className="noise" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="cursor-aura" aria-hidden="true" />

      <div className="debris-field" aria-hidden="true">
        {DEBRIS.map((piece, index) => (
          <span
            key={index}
            className="debris"
            style={
              {
                '--x': `${piece.x}vw`,
                '--y': `${piece.y}vh`,
                '--rotation': `${piece.rotation}deg`,
                '--delay': `${piece.delay}s`,
                '--size': `${piece.size}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="cursor-swarm" aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => (
          <span key={index} style={{ '--i': index } as CSSProperties} />
        ))}
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Anomaly Research Council home">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>
            <strong>A.R.C.</strong>
            <small>ANOMALY RESEARCH COUNCIL</small>
          </span>
        </a>

        <div className="header-status" aria-label={`Current phase: ${current.phase}`}>
          <span className="status-light" aria-hidden="true" />
          <span>CHAMBER 07</span>
          <b>{current.phase}</b>
        </div>

        <button
          className="sound-toggle"
          type="button"
          aria-pressed={soundOn}
          onClick={() => setSoundOn((value) => !value)}
        >
          <span className="sound-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          SOUND {soundOn ? 'ON' : 'OFF'}
        </button>
      </header>

      <aside className="act-rail" aria-label="Incident progression">
        <span className="rail-caption">INCIDENT LOG</span>
        <ol>
          {ACT_LABELS.map((label, index) => {
            const act = index + 1;
            return (
              <li key={label} className={stage >= act ? 'reached' : ''}>
                <span>{String(act).padStart(2, '0')}</span>
                <b>{label}</b>
              </li>
            );
          })}
        </ol>
      </aside>

      <section id="top" className="hero" aria-labelledby="incident-title">
        <p className="eyebrow">
          <span aria-hidden="true">◆</span>
          {current.eyebrow}
          <span aria-hidden="true">◆</span>
        </p>

        <div className="title-frame">
          <span className="bracket bracket-left" aria-hidden="true" />
          <div key={`title-${stage}`} className="title-copy">
            <h1 id="incident-title">
              <span>{current.lead}</span>
              <strong>{current.emphasis}</strong>
            </h1>
            <p>{current.detail}</p>
          </div>
          <span className="bracket bracket-right" aria-hidden="true" />
        </div>

        <div className="machine-wrap">
          <div className="coordinate coordinate-top" aria-hidden="true">
            X·077 / Y·000
          </div>
          <div className="orbit orbit-one" aria-hidden="true">
            <i />
          </div>
          <div className="orbit orbit-two" aria-hidden="true">
            <i />
          </div>
          <div className="orbit orbit-three" aria-hidden="true" />
          <div className="event-horizon" aria-hidden="true" />
          <div className="machine-shadow" aria-hidden="true" />
          <div className="button-plinth">
            <span className="bolt bolt-a" aria-hidden="true" />
            <span className="bolt bolt-b" aria-hidden="true" />
            <span className="bolt bolt-c" aria-hidden="true" />
            <span className="bolt bolt-d" aria-hidden="true" />
            <span key={`burst-${burstKey}`} className="shockwave" aria-hidden="true" />
            <button
              className="forbidden-button"
              type="button"
              onClick={advance}
              aria-label={
                stage === STAGES.length - 1
                  ? `${current.action}. Reset the incident to the beginning.`
                  : `${current.action}. Advance to the next act.`
              }
            >
              <span className="button-glow" aria-hidden="true" />
              <span className="button-face">
                <span className="button-specular" aria-hidden="true" />
                <span className="button-label">{current.action}</span>
                <span className="button-subline">PROTOCOL 77</span>
              </span>
            </button>
          </div>
          <div className="coordinate coordinate-bottom" aria-hidden="true">
            OBJECT MASS: {stage < 5 ? '0.000' : stage === 5 ? '∞.001' : '∞'}
          </div>
        </div>

        <div className="system-readout" role="status" aria-live="assertive" aria-atomic="true">
          <span className="readout-index">{String(stage).padStart(2, '0')}</span>
          <p>{current.system}</p>
          <span className="readout-code">ARC://77-{729 + stage * 131}</span>
        </div>
      </section>

      <aside className="specimen-card" aria-label="Device classification">
        <span className="specimen-label">OBJECT 77-A</span>
        <div className="barcode" aria-hidden="true" />
        <dl>
          <div>
            <dt>CLASS</dt>
            <dd>{stage < 4 ? 'DORMANT' : stage < 7 ? 'UNWISE' : 'REDACTED'}</dd>
          </div>
          <div>
            <dt>RISK</dt>
            <dd>{Math.min(999, 3 + stage * 137)}%</dd>
          </div>
          <div>
            <dt>OWNER</dt>
            <dd>NOT US</dd>
          </div>
        </dl>
        <p>Never expose to moisture, moonlight, or people who click terms without reading them.</p>
      </aside>

      <div className="broadcast" aria-hidden={stage !== 4}>
        <div className="broadcast-stripe">EMERGENCY / EMERGENCY / EMERGENCY / EMERGENCY /</div>
        <div className="broadcast-message">
          <span>FACILITY-WIDE NOTICE</span>
          <strong>IT WAS THEM.</strong>
          <p>YES, THE PERSON LOOKING AT THIS SCREEN.</p>
        </div>
        <div className="broadcast-stripe bottom">DO NOT PANIC / PANIC SELECTIVELY / DO NOT PANIC /</div>
      </div>

      <div className="rewind-flash" aria-hidden={stage !== 7}>
        <span>REWINDING CONSEQUENCES</span>
      </div>

      <footer className="site-footer">
        <span>PROPERTY OF NOBODY SENSIBLE</span>
        <span className="escape-hint"><kbd>ESC</kbd> EMERGENCY RESET</span>
        <span>© 19██—NOW</span>
      </footer>
    </main>
  );
}
