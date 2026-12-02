import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const LAB = 'https://light-lab-tan.vercel.app';

interface Study {
  title: string;
  kind: '2D' | '3D';
  blurb: string;
  path: string;
}

// Light Lab: small light studies, all lit by the real sun over Danville, CA.
const studies: Study[] = [
  { title: 'Window light', kind: '2D', blurb: 'Window grid, blinds and leaf shadows on a bare wall, in CSS and in GLSL.', path: '/studies/room-wall/' },
  { title: 'Sun', kind: '3D', blurb: 'One sun drives the sky, shadows, fog and exposure of a bare room.', path: '/studies/sun/' },
  { title: 'Light cookie', kind: '3D', blurb: 'Blinds and leaf dapples projected by the sun, with physically sized soft edges.', path: '/studies/cookie/' },
  { title: 'Soft shadows + AO', kind: '3D', blurb: 'Shadows sharp at contact and soft at a distance; corners dim the sky light.', path: '/studies/soft-shadows/' },
  { title: 'God rays', kind: '3D', blurb: 'Sunbeams in the haze, striped by the window and the leaves.', path: '/studies/god-rays/' },
];

export default function Spaces() {
  return (
    <section id="spaces" className="py-24 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-4 uppercase tracking-wider"
          style={{ fontFamily: "'Orbitron', sans-serif", color: 'var(--color-text)' }}
        >
          Spaces
        </motion.h2>
        <p className="text-center text-sm opacity-70 mb-12 max-w-2xl mx-auto" style={{ color: 'var(--color-text)' }}>
          Light Lab: small lighting studies, each lit by the live sun over Danville, CA, with a "how it works" for every one.
          The faint light behind this page comes from it too.{' '}
          <a href={LAB} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: 'var(--color-accent)' }}>
            Open the lab
          </a>
          {' · '}
          <a href="https://github.com/erictweng/light-lab" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: 'var(--color-accent)' }}>
            Source
          </a>
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {studies.map((s, i) => (
            <motion.li
              key={s.path}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
              viewport={{ once: true, margin: '-50px' }}
            >
              <a
                href={LAB + s.path}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${s.title}, ${s.kind} light study (opens in a new tab)`}
                className="spaces-card rounded-xl p-5 h-full flex flex-col"
                style={{ backgroundColor: 'var(--color-bg)' }}
              >
                <span className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--color-accent)' }}>
                  {s.kind} study
                </span>
                <span className="text-lg font-bold mb-2" style={{ color: 'var(--color-text)' }}>
                  {s.title}
                </span>
                <span className="text-sm leading-relaxed opacity-70 mb-4" style={{ color: 'var(--color-text)' }}>
                  {s.blurb}
                </span>
                <span className="spaces-cta mt-auto inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>
                  Open <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>

      <style>{`
        .spaces-card {
          border: 1px solid color-mix(in srgb, var(--color-accent) 20%, transparent);
          transition: transform 0.3s ease, border-color 0.3s ease;
        }
        .spaces-card:hover { transform: translateY(-4px); border-color: var(--color-accent); }
        .spaces-card:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 4px; }
        .spaces-card:hover .spaces-cta, .spaces-card:focus-visible .spaces-cta { text-decoration: underline; text-underline-offset: 4px; }
        @media (prefers-reduced-motion: reduce) { .spaces-card, .spaces-card:hover { transition: none; transform: none; } }
      `}</style>
    </section>
  );
}
