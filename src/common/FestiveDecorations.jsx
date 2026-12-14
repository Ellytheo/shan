import { useState, useMemo, useEffect, useRef } from 'react';
import './FestiveDecorations.css';
import PineGarlands from './PineGarlands';

const RIBBON_DISMISSED_KEY = 'shanvilla_festive_ribbon_dismissed_v2';
const FESTIVE_END_DATE = new Date('2027-01-10T00:00:00').getTime();
const BULB_COLORS = ['gold', 'red', 'emerald', 'warm'];
const SNOWFLAKE_CHARS = ['❄', '❅', '❆', '•'];
const SPARKLE_CHARS = ['✦', '✧', '✨', '⋆'];

function createSnowflakes(count = 28) {
  return Array.from({ length: count }, (_, i) => {
    const left = (i * 37 + 13) % 100;
    const size = 10 + ((i * 7) % 12);
    const duration = 9 + ((i * 5) % 10);
    const delay = -((i * 1.7) % 12);
    const drift = (i % 2 === 0 ? 1 : -1) * (18 + ((i * 11) % 35));
    const opacity = 0.45 + ((i * 13) % 45) / 100;
    const char = SNOWFLAKE_CHARS[i % SNOWFLAKE_CHARS.length];

    return {
      id: i,
      left: `${left}%`,
      fontSize: `${size}px`,
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
      '--flake-drift': `${drift}px`,
      '--flake-opacity': opacity.toFixed(2),
      char,
    };
  });
}

function createCoiledLights(count = 36) {
  return Array.from({ length: count }, (_, i) => {
    const left = (i / (count - 1)) * 98 + 1;
    // Coiled wave vertical offset (px)
    const phase = (i % 4) * (Math.PI / 2);
    const top = 12 + Math.sin(phase) * 9;
    return {
      id: i,
      left: `${left.toFixed(2)}%`,
      top: `${top.toFixed(1)}px`,
      color: BULB_COLORS[i % BULB_COLORS.length],
      animationDelay: `${((i * 0.27) % 2.4).toFixed(2)}s`,
    };
  });
}

function createBokeh(count = 14) {
  return Array.from({ length: count }, (_, i) => {
    const left = (i * 43 + 7) % 100;
    const size = 18 + ((i * 11) % 34);
    const duration = 12 + ((i * 3) % 10);
    const delay = -((i * 1.9) % 14);
    const drift = (i % 2 === 0 ? 1 : -1) * (15 + ((i * 7) % 30));

    return {
      id: i,
      left: `${left}%`,
      width: `${size}px`,
      height: `${size}px`,
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
      '--bokeh-drift': `${drift}px`,
    };
  });
}

export default function FestiveDecorations() {
  const [enabled, setEnabled] = useState(() => Date.now() < FESTIVE_END_DATE);

  useEffect(() => {
    const remaining = FESTIVE_END_DATE - Date.now();
    if (remaining <= 0) {
      setEnabled(false);
      return undefined;
    }

    const MAX_TIMEOUT = 2147483647;
    const delay = Math.min(remaining, MAX_TIMEOUT);
    const timer = setTimeout(() => {
      if (Date.now() >= FESTIVE_END_DATE) {
        setEnabled(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [enabled]);

  const [ribbonVisible, setRibbonVisible] = useState(() => {
    try {
      return sessionStorage.getItem(RIBBON_DISMISSED_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  const [sparkles, setSparkles] = useState([]);
  const lastSparkleTime = useRef(0);
  const sparkleIdRef = useRef(0);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 576px)').matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(max-width: 576px)');
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const snowflakes = useMemo(() => createSnowflakes(isMobile ? 32 : 65), [isMobile]);
  const coiledLights = useMemo(() => createCoiledLights(isMobile ? 16 : 25), [isMobile]);
  const bokehs = useMemo(() => createBokeh(isMobile ? 10 : 20), [isMobile]);

  useEffect(() => {
    if (!enabled) return undefined;

    const handlePointerMove = (e) => {
      const now = Date.now();
      if (now - lastSparkleTime.current < 35) return;
      lastSparkleTime.current = now;

      const id = ++sparkleIdRef.current;
      const char = SPARKLE_CHARS[id % SPARKLE_CHARS.length];
      setSparkles((prev) => [...prev.slice(-24), { id, x: e.clientX, y: e.clientY, char }]);

      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 750);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    if (!seasonActive) {
    return null;
  }

  return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [enabled]);

  const dismissRibbon = () => {
    setRibbonVisible(false);
    try {
      sessionStorage.setItem(RIBBON_DISMISSED_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  if (!seasonActive) {
    return null;
  }

  return (
    <>
      {enabled && (
        <>
          <div className="festive-overlay" aria-hidden="true">
            <PineGarlands />
            <div className="festive-coiled-lights">
              <svg
                className="festive-coiled-wire"
                viewBox="0 0 1200 28"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0,12 Q15,2 30,12 T60,12 T90,12 T120,12 T150,12 T180,12 T210,12 T240,12 T270,12 T300,12 T330,12 T360,12 T390,12 T420,12 T450,12 T480,12 T510,12 T540,12 T570,12 T600,12 T630,12 T660,12 T690,12 T720,12 T750,12 T780,12 T810,12 T840,12 T870,12 T900,12 T930,12 T960,12 T990,12 T1020,12 T1050,12 T1080,12 T1110,12 T1140,12 T1170,12 T1200,12"
                  fill="none"
                  stroke="rgba(212, 175, 55, 0.55)"
                  strokeWidth="1.5"
                />
              </svg>
              {coiledLights.map((led) => (
                <span
                  key={led.id}
                  className={`festive-fairy-led festive-fairy-led--${led.color}`}
                  style={{
                    left: led.left,
                    top: led.top,
                    animationDelay: led.animationDelay,
                  }}
                />
              ))}
            </div>

            <div className="festive-ornament festive-ornament--left">
              <div className="festive-ornament__string" />
              <div className="festive-ornament__bauble" />
            </div>
            <div className="festive-ornament festive-ornament--right">
              <div className="festive-ornament__string" />
              <div className="festive-ornament__bauble" />
            </div>

            {bokehs.map((bokeh) => (
              <span
                key={bokeh.id}
                className="festive-bokeh"
                style={{
                  left: bokeh.left,
                  width: bokeh.width,
                  height: bokeh.height,
                  animationDuration: bokeh.animationDuration,
                  animationDelay: bokeh.animationDelay,
                  '--bokeh-drift': bokeh['--bokeh-drift'],
                }}
              />
            ))}

            {snowflakes.map((flake) => (
              <span
                key={flake.id}
                className="festive-snowflake"
                style={{
                  left: flake.left,
                  fontSize: flake.fontSize,
                  animationDuration: flake.animationDuration,
                  animationDelay: flake.animationDelay,
                  '--flake-drift': flake['--flake-drift'],
                  '--flake-opacity': flake['--flake-opacity'],
                }}
              >
                {flake.char}
              </span>
            ))}

            {sparkles.map((s) => (
              <span
                key={s.id}
                className="festive-sparkle"
                style={{ left: s.x, top: s.y }}
              >
                {s.char}
              </span>
            ))}
          </div>

          {ribbonVisible && (
            <div className="festive-ribbon" role="status">
              <span aria-hidden="true">✨</span>
              <span>Wishing You Joyful Holidays & a Prosperous New Year </span>
              <button
                type="button"
                className="festive-ribbon__close"
                onClick={dismissRibbon}
                aria-label="Dismiss festive greeting"
              >
                ×
              </button>
            </div>
          )}
        </>
      )}


    </>
  );
}
