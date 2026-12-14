import './PineGarlands.css';
import pineGarlandImg from '../images/pine-garland.png';
import pineGarlandThinImg from '../images/pine-garland-thin.png';

const GARLAND_LEDS = [
  { id: 1, top: '8%', left: '42%', delay: '0s' },
  { id: 2, top: '16%', left: '58%', delay: '0.4s' },
  { id: 3, top: '25%', left: '38%', delay: '0.8s' },
  { id: 4, top: '34%', left: '62%', delay: '1.2s' },
  { id: 5, top: '44%', left: '44%', delay: '0.2s' },
  { id: 6, top: '53%', left: '56%', delay: '0.6s' },
  { id: 7, top: '63%', left: '40%', delay: '1.0s' },
  { id: 8, top: '72%', left: '60%', delay: '1.4s' },
  { id: 9, top: '82%', left: '46%', delay: '0.3s' },
  { id: 10, top: '91%', left: '54%', delay: '0.9s' },
];

function DesktopGarland({ side }) {
  return (
    <div className={`festive-garland festive-garland--desktop festive-garland--${side}`}>
      <picture>
        <source media="(max-width: 576px)" srcSet={pineGarlandThinImg} />
        <img
          src={pineGarlandImg}
          alt=""
          className="festive-garland__img"
          draggable={false}
        />
      </picture>
      <div className="festive-garland__leds">
        {GARLAND_LEDS.map((led) => (
          <span
            key={led.id}
            className="festive-garland-light"
            style={{
              top: led.top,
              left: led.left,
              animationDelay: led.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function MobileGarland({ side }) {
  return (
    <svg
      className={`festive-garland-mobile festive-garland-mobile--${side}`}
      viewBox="0 0 36 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Delicate vertical stem */}
      <path
        d="M 5 0 Q 12 80, 7 160 T 5 310"
        stroke="#2d4a35"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Thin, demure pine needles */}
      <g stroke="#14532d" strokeWidth="1.6" strokeLinecap="round">
        <path d="M 6 10 L 22 18 M 7 24 L 24 34 M 8 40 L 22 50 M 9 56 L 23 66" />
        <path d="M 9 72 L 22 82 M 8 88 L 21 98 M 7 104 L 20 114 M 7 120 L 20 130" />
        <path d="M 7 136 L 21 146 M 7 152 L 20 162 M 6 168 L 19 178 M 6 184 L 18 194" />
        <path d="M 6 200 L 18 210 M 6 216 L 17 226 M 5 232 L 16 242 M 5 248 L 15 258" />
        <path d="M 5 264 L 14 274 M 5 280 L 13 290 M 5 296 L 11 304" />
      </g>
      <g stroke="#228b4e" strokeWidth="1.1" strokeLinecap="round">
        <path d="M 6 16 L 18 24 M 8 48 L 19 56 M 8 80 L 19 88 M 7 112 L 18 120" />
        <path d="M 7 144 L 18 152 M 6 176 L 16 184 M 6 208 L 15 216 M 5 240 L 13 248" />
        <path d="M 5 272 L 12 280" />
      </g>
      {/* Tiny crimson berries */}
      <circle cx="15" cy="44" r="2.1" fill="#d90429" />
      <circle cx="14" cy="126" r="2.1" fill="#d90429" />
      <circle cx="12" cy="212" r="2" fill="#d90429" />
      <circle cx="10" cy="282" r="1.9" fill="#d90429" />
      {/* Soft warm fairy lights */}
      <circle cx="17" cy="26" r="2.6" fill="#fff3b0" className="festive-garland-light" style={{ animationDelay: '0s' }} />
      <circle cx="16" cy="86" r="2.6" fill="#ffd166" className="festive-garland-light" style={{ animationDelay: '0.5s' }} />
      <circle cx="15" cy="166" r="2.6" fill="#fff3b0" className="festive-garland-light" style={{ animationDelay: '1.0s' }} />
      <circle cx="13" cy="246" r="2.4" fill="#ffd166" className="festive-garland-light" style={{ animationDelay: '1.5s' }} />
    </svg>
  );
}

export default function PineGarlands() {
  return (
    <div className="festive-garlands" aria-hidden="true">
      <DesktopGarland side="left" />
      <DesktopGarland side="right" />
    </div>
  );
}
