import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/*
 * Kawaii 20x18 pixel-art cat sprites (Neko Atsume / Stardew inspired)
 *   . = transparent
 *   o = outline
 *   b = main fur
 *   s = secondary fur / shadow / tabby patch
 *   c = cream/white belly, socks & muzzle
 *   w = bright eye sparkle highlight
 *   p = rosy blush / inner ear / nose
 *   e = eye pupil
 */

const CALICO_FRAMES = {
  idle: [
    '..oo........oo......',
    '.opbo......opbo.....',
    '.osbboooooobbsbo....',
    '.obbbbbssbbbbbbbo...',
    '.obbbbsbbsbbbbbbo...',
    '.obbbbbbbbbbbbbbo...',
    '.obbeebbbbbeebbbo...',
    '.obbewbbbbbewbbbo...',
    '.obpbbbppbbbbbpbo...',
    '..obbbbccbbbbbo..o..',
    '..oobbbbbbbbbbo.oso.',
    '..obccbbbbbbccboobo.',
    '..obccbbbbbbccbbbo..',
    '..obbbssssssbbbbo...',
    '...obbbbbbbbbbbo....',
    '...ocbbo..obbcbo....',
    '...oooo....oooo.....',
  ],
  walkA: [
    '..oo........oo......',
    '.opbo......opbo.....',
    '.osbboooooobbsbo....',
    '.obbbbbssbbbbbbbo...',
    '.obbbbsbbsbbbbbbo...',
    '.obbbbbbbbbbbbbbo...',
    '.obbeebbbbbeebbbo...',
    '.obbewbbbbbewbbbo...',
    '.obpbbbppbbbbbpbo.o.',
    '..obbbbccbbbbbo..oso',
    '..oobbbbbbbbbbo.obo.',
    '..obccbbbbbbccbbbo..',
    '..obbbssssssbbbbo...',
    '...obbbbbbbbbbbo....',
    '..ocbbo...obbcbo....',
    '..oooo.....oooo.....',
    '....................',
  ],
  walkB: [
    '..oo........oo......',
    '.opbo......opbo.....',
    '.osbboooooobbsbo....',
    '.obbbbbssbbbbbbbo...',
    '.obbbbsbbsbbbbbbo...',
    '.obbbbbbbbbbbbbbo...',
    '.obbeebbbbbeebbbo...',
    '.obbewbbbbbewbbbo...',
    '.obpbbbppbbbbbpbo...',
    '..obbbbccbbbbbo..o..',
    '..oobbbbbbbbbbo.oso.',
    '..obccbbbbbbccboobo.',
    '..obbbssssssbbbbo...',
    '...obbbbbbbbbbbo....',
    '....ocbboobbcbo.....',
    '....oooo..oooo......',
    '....................',
  ],
  blink: [
    '..oo........oo......',
    '.opbo......opbo.....',
    '.osbboooooobbsbo....',
    '.obbbbbssbbbbbbbo...',
    '.obbbbsbbsbbbbbbo...',
    '.obbbbbbbbbbbbbbo...',
    '.obbbbbbbbbbbbbbo...',
    '.obbeebbbbbeebbbo...',
    '.obpbbbppbbbbbpbo...',
    '..obbbbccbbbbbo..o..',
    '..oobbbbbbbbbbo.oso.',
    '..obccbbbbbbccboobo.',
    '..obccbbbbbbccbbbo..',
    '..obbbssssssbbbbo...',
    '...obbbbbbbbbbbo....',
    '...ocbbo..obbcbo....',
    '...oooo....oooo.....',
  ],
  happy: [
    '..oo........oo......',
    '.opbo......opbo.....',
    '.osbboooooobbsbo....',
    '.obbbbbssbbbbbbbo...',
    '.obbbbsbbsbbbbbbo...',
    '.obbebbbbbbbebbbo...',
    '.obebebbbbbebebbo...',
    '.obbbbbbbbbbbbbbo...',
    '.obppbbppbbbbppbo.o.',
    '..obbbbccbbbbbo..oso',
    '..oobbbbbbbbbbo.obo.',
    '..obccbbbbbbccbbbo..',
    '..obbbssssssbbbbo...',
    '...obbbbbbbbbbbo....',
    '...ocbbo..obbcbo....',
    '...oooo....oooo.....',
    '....................',
  ],
  flee: [
    '..oo........oo......',
    '.opbo......opbo.....',
    '.osbboooooobbsbo....',
    '.obbbbbssbbbbbbbo...',
    '.obbbbsbbsbbbbbbo...',
    '.obbewbbbbbewbbbo...',
    '.obbeebbbbbeebbbo...',
    '.obpbbbppbbbbbpbo...',
    '..obbbbccbbbbbo..oo.',
    '..oobbbbbbbbbbo.oso.',
    '..obccbbbbbbccboobo.',
    '..obbbssssssbbbbo...',
    '..oobbbbbbbbbbbo....',
    '.ocbbo......obbcbo..',
    '.oooo........oooo...',
    '....................',
    '....................',
  ],
};

// Reuse identical clean anatomy for Oreo tuxedo cat with its own palette
const PixelCatSprite = ({ variant = 'mochi', state = 'walkA' }) => {
  const palettes = {
    // Mochi: Cream & warm orange calico
    mochi: {
      o: '#3b2b27',
      b: '#fff6ea',
      s: '#f2a65a',
      c: '#ffffff',
      w: '#ffffff',
      p: '#ff9ebb',
      e: '#2c2220',
      '-': '#d9b59a',
    },
    // Oreo: Fluffy slate-charcoal tuxedo with crisp white socks & golden sparkle eyes
    oreo: {
      o: '#e6e8f2',
      b: '#2b2f3d',
      s: '#1e212d',
      c: '#f7f8fc',
      w: '#ffffff',
      p: '#ff9ebb',
      e: '#ffd166',
      '-': '#8c94b0',
    },
  };

  const pal = palettes[variant] || palettes.mochi;
  const grid = CALICO_FRAMES[state] || CALICO_FRAMES.idle;

  return (
    <svg
      viewBox="0 0 20 17"
      className="w-[54px] h-[46px] sm:w-[62px] sm:h-[52px] drop-shadow-[0_6px_12px_rgba(0,0,0,0.3)]"
      style={{ shapeRendering: 'crispEdges' }}
      aria-hidden="true"
    >
      {grid.map((row, y) =>
        row.split('').map((ch, x) => {
          if (ch === '.') return null;
          let fill = pal[ch];
          if (variant === 'oreo' && state === 'happy' && ch === 'e') {
            fill = '#ffd166';
          }
          if (state === 'flee' && ch === 'w') fill = '#a5f3fc';
          // Extra bright cheek blush when happy
          if (state === 'happy' && ch === 'p') fill = '#ff80aa';
          return <rect key={`${x}-${y}`} x={x} y={y} width={1.04} height={1.04} fill={fill} />;
        })
      )}
    </svg>
  );
};

const CATCH_PHRASES = [
  'Meow~ ketangkap! 🐾',
  'Mochi minta ikan~ 🐟',
  'Purrr... elus lagi! ♥',
  'Eh ampun dong! 😆',
  'Jangan ganggu tidur~',
  'Hehe ketauan deh~ ✨',
  'Cepat juga cursor-mu!',
  'Nyaa~ sayang kamu! 💕',
  'Lagi jaga portofolio~',
  'Awas nanti kabur lagi!',
];

const PixelCats = () => {
  const catsRef = useRef([
    {
      id: 'mochi',
      variant: 'mochi',
      name: 'Mochi',
      x: 200,
      y: 420,
      vx: 0.7,
      vy: 0.1,
      targetX: 480,
      targetY: 460,
      facing: 1,
      mode: 'wander', // wander | sit | flee | caught
      cooldown: 0,
      wanderTimer: 160,
      sitTimer: 0,
      dustTimer: 0,
    },
    {
      id: 'oreo',
      variant: 'oreo',
      name: 'Oreo',
      x: 640,
      y: 500,
      vx: -0.6,
      vy: 0.15,
      targetX: 280,
      targetY: 480,
      facing: -1,
      mode: 'wander',
      cooldown: 0,
      wanderTimer: 220,
      sitTimer: 0,
      dustTimer: 0,
    },
  ]);

  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const [renderCats, setRenderCats] = useState([]);
  const [bubbles, setBubbles] = useState({});
  const [bursts, setBursts] = useState([]);
  const [dusts, setDusts] = useState([]);
  const [stepFrame, setStepFrame] = useState(0);
  const [blink, setBlink] = useState(false);
  const phraseIdxRef = useRef(0);

  const triggerCatch = (cat) => {
    const now = Date.now();
    const phrase = CATCH_PHRASES[phraseIdxRef.current % CATCH_PHRASES.length];
    phraseIdxRef.current += 1;

    cat.mode = 'caught';
    cat.cooldown = 140;

    setBubbles((prev) => ({
      ...prev,
      [cat.id]: { text: phrase, id: now },
    }));

    const burstId = `${cat.id}-${now}`;
    const icons = ['♥', '✦', '💕', '★', '♥', '✨', '♥', '🐾'];
    const particles = icons.map((char, i) => {
      const angle = (i / icons.length) * Math.PI * 2;
      return {
        id: `${burstId}-${i}`,
        dx: Math.cos(angle) * (32 + Math.random() * 24),
        dy: Math.sin(angle) * (28 + Math.random() * 18) - 16,
        char,
      };
    });
    setBursts((prev) => [...prev, { id: burstId, x: cat.x, y: cat.y, particles }]);

    setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== burstId));
    }, 950);

    setTimeout(() => {
      setBubbles((prev) => {
        if (prev[cat.id]?.id !== now) return prev;
        const copy = { ...prev };
        delete copy[cat.id];
        return copy;
      });
    }, 2500);
  };

  useEffect(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    catsRef.current[0].x = Math.max(80, w * 0.18);
    catsRef.current[0].y = Math.max(180, h * 0.76);
    catsRef.current[1].x = Math.max(140, w * 0.78);
    catsRef.current[1].y = Math.max(180, h * 0.68);

    const onMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    const stepTimer = setInterval(() => {
      setStepFrame((f) => (f === 0 ? 1 : 0));
    }, 180);

    const blinkTimer = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 180);
    }, 3400);

    let rafId;
    const marginX = 56;
    const marginTop = 108;
    const marginBottom = 56;

    const loop = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mouse = mouseRef.current;

      const snapshot = catsRef.current.map((cat) => {
        if (cat.cooldown > 0) cat.cooldown -= 1;

        const dx = cat.x - mouse.x;
        const dy = cat.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (cat.mode === 'caught') {
          cat.vx *= 0.84;
          cat.vy *= 0.84;
          if (cat.cooldown <= 80) {
            cat.mode = 'flee';
            const angle = Math.atan2(dy || 0.25, dx || 0.25) + (Math.random() - 0.5) * 0.6;
            cat.vx = Math.cos(angle) * 5.0;
            cat.vy = Math.sin(angle) * 5.0;
          }
        } else if (mouse.active && dist < 38 && cat.cooldown === 0) {
          triggerCatch(cat);
        } else if (mouse.active && dist < 135 && cat.cooldown < 80) {
          cat.mode = 'flee';
          cat.sitTimer = 0;
          const nx = dist > 0.1 ? dx / dist : 1;
          const ny = dist > 0.1 ? dy / dist : -0.3;
          const fleeSpeed = 4.0 + (1 - dist / 135) * 2.4;
          cat.vx += (nx * fleeSpeed - cat.vx) * 0.22;
          cat.vy += (ny * fleeSpeed - cat.vy) * 0.22;

          // Spawn cute tiny pixel dust puffs when sprinting!
          cat.dustTimer += 1;
          if (cat.dustTimer % 9 === 0) {
            const dustId = `${cat.id}-${Date.now()}-${Math.random()}`;
            setDusts((prev) => [
              ...prev.slice(-10),
              { id: dustId, x: cat.x, y: cat.y + 18 },
            ]);
            setTimeout(() => {
              setDusts((prev) => prev.filter((d) => d.id !== dustId));
            }, 460);
          }
        } else if (cat.mode === 'sit') {
          cat.vx *= 0.78;
          cat.vy *= 0.78;
          cat.sitTimer -= 1;
          if (cat.sitTimer <= 0) {
            cat.mode = 'wander';
            cat.targetX = marginX + Math.random() * Math.max(120, vw - marginX * 2);
            cat.targetY = marginTop + Math.random() * Math.max(160, vh - marginTop - marginBottom);
            cat.wanderTimer = 180 + Math.random() * 180;
          }
        } else {
          cat.mode = 'wander';
          cat.wanderTimer -= 1;
          if (cat.wanderTimer <= 0 || Math.hypot(cat.targetX - cat.x, cat.targetY - cat.y) < 28) {
            if (Math.random() < 0.35) {
              // Take a cute little sitting break!
              cat.mode = 'sit';
              cat.sitTimer = 150 + Math.random() * 140;
            } else {
              cat.targetX = marginX + Math.random() * Math.max(120, vw - marginX * 2);
              cat.targetY = marginTop + Math.random() * Math.max(160, vh - marginTop - marginBottom);
              cat.wanderTimer = 180 + Math.random() * 180;
            }
          }
          const tdx = cat.targetX - cat.x;
          const tdy = cat.targetY - cat.y;
          const tdist = Math.hypot(tdx, tdy) || 1;
          const speed = 0.68;
          cat.vx += ((tdx / tdist) * speed - cat.vx) * 0.05;
          cat.vy += ((tdy / tdist) * speed - cat.vy) * 0.05;
        }

        cat.x += cat.vx;
        cat.y += cat.vy;

        if (cat.x < marginX) {
          cat.x = marginX;
          cat.vx = Math.abs(cat.vx) * 1.1 + 1.2;
          cat.targetX = vw * (0.4 + Math.random() * 0.4);
        } else if (cat.x > vw - marginX) {
          cat.x = vw - marginX;
          cat.vx = -Math.abs(cat.vx) * 1.1 - 1.2;
          cat.targetX = vw * (0.2 + Math.random() * 0.4);
        }
        if (cat.y < marginTop) {
          cat.y = marginTop;
          cat.vy = Math.abs(cat.vy) * 1.1 + 1.0;
          cat.targetY = vh * (0.5 + Math.random() * 0.3);
        } else if (cat.y > vh - marginBottom) {
          cat.y = vh - marginBottom;
          cat.vy = -Math.abs(cat.vy) * 1.1 - 1.0;
          cat.targetY = vh * (0.3 + Math.random() * 0.3);
        }

        if (Math.abs(cat.vx) > 0.14) {
          cat.facing = cat.vx >= 0 ? -1 : 1;
        }

        return {
          id: cat.id,
          variant: cat.variant,
          x: cat.x,
          y: cat.y,
          facing: cat.facing,
          mode: cat.mode,
        };
      });

      setRenderCats(snapshot);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      clearInterval(stepTimer);
      clearInterval(blinkTimer);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCatClick = (id) => {
    const cat = catsRef.current.find((c) => c.id === id);
    if (cat) triggerCatch(cat);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden hidden sm:block">
      {/* Cute dust puffs when fleeing */}
      <AnimatePresence>
        {dusts.map((d) => (
          <motion.span
            key={d.id}
            initial={{ opacity: 0.7, scale: 0.5 }}
            animate={{ opacity: 0, scale: 1.6, y: -6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, ease: 'easeOut' }}
            style={{ left: d.x, top: d.y }}
            className="absolute w-2.5 h-2.5 rounded-full bg-subtle/50 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          />
        ))}
      </AnimatePresence>

      {/* Pixel heart/sparkle bursts on catch */}
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ left: burst.x, top: burst.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            {burst.particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0.35, opacity: 1 }}
                animate={{ x: p.dx, y: p.dy, scale: 1.25, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.82, ease: 'easeOut' }}
                className={`absolute text-sm font-bold select-none ${
                  p.char === '♥' || p.char === '💕' ? 'text-rose-400' : 'text-amber-300'
                }`}
              >
                {p.char}
              </motion.span>
            ))}
          </div>
        ))}
      </AnimatePresence>

      {/* The 2 Cute Interactive Pixel Cats */}
      {renderCats.map((cat) => {
        const bubble = bubbles[cat.id];
        const isFlee = cat.mode === 'flee';
        const isCaught = cat.mode === 'caught';
        const isSit = cat.mode === 'sit';

        const spriteState = isCaught
          ? 'happy'
          : isFlee
            ? 'flee'
            : isSit
              ? blink
                ? 'blink'
                : 'idle'
              : blink
                ? 'blink'
                : stepFrame === 0
                  ? 'walkA'
                  : 'walkB';

        return (
          <div
            key={cat.id}
            style={{
              transform: `translate3d(${cat.x}px, ${cat.y}px, 0) translate(-50%, -50%)`,
            }}
            className="absolute top-0 left-0 will-change-transform"
          >
            {/* Speech bubble when caught */}
            <AnimatePresence>
              {bubble && (
                <motion.div
                  key={bubble.id}
                  initial={{ opacity: 0, y: 10, scale: 0.78 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.85 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-accent text-accent-ink font-mono text-[10px] font-semibold shadow-lg pointer-events-none"
                >
                  {bubble.text}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Cute mood badge above cat */}
            {!bubble && isFlee && (
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 font-mono text-xs font-bold text-rose-400 animate-bounce pointer-events-none">
                !
              </span>
            )}
            {!bubble && isSit && (
              <motion.span
                animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.1, repeat: Infinity }}
                className="absolute -top-5 right-1 font-mono text-[10px] text-muted pointer-events-none"
              >
                z♪
              </motion.span>
            )}

            <button
              type="button"
              onClick={() => handleCatClick(cat.id)}
              title="Tangkap aku!"
              aria-label={`Play with ${cat.id} pixel cat`}
              className="pointer-events-auto cursor-pointer focus:outline-none block"
            >
              <motion.div
                animate={
                  isCaught
                    ? { y: [0, -16, 0, -9, 0], rotate: [0, -10, 10, -5, 0] }
                    : isFlee
                      ? { y: [0, -6, 0] }
                      : isSit
                        ? { scaleY: [1, 0.96, 1] }
                        : { y: 0 }
                }
                transition={
                  isCaught
                    ? { duration: 0.58, ease: 'easeOut' }
                    : isFlee
                      ? { duration: 0.18, repeat: Infinity }
                      : isSit
                        ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.2 }
                }
                style={{ transform: `scaleX(${cat.facing})` }}
              >
                <PixelCatSprite variant={cat.variant} state={spriteState} />
              </motion.div>
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default PixelCats;
