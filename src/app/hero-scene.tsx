import DepthTilt from './depth-tilt'

// The hero picture, built from scratch: a thick 3D business card standing on a glowing plate,
// its photo, buttons and save bar lifted off the surface at different depths,
// and a ring of contact icons orbiting around it. Decorative only: it shows no real data.
const ORBIT = [
  { name: 'Call', a: 0, y: '-2.2rem', c1: '#7c4dff', c2: '#ff6fb5', path: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z' },
  { name: 'WhatsApp', a: 60, y: '3.5rem', c1: '#22c55e', c2: '#15803d', path: 'M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z M9 9c0 3 3 6 6 6 M9 9l1-1 1.2 2-.8 1 M15 15l1-.8 2 1.2-1 1' },
  { name: 'Email', a: 120, y: '-5rem', c1: '#e0359a', c2: '#7c3aed', path: 'M3 6h18v12H3z M3 7l9 6 9-6' },
  { name: 'Map', a: 180, y: '2rem', c1: '#f59e0b', c2: '#ef4444', path: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
  { name: 'QR', a: 240, y: '-3.4rem', c1: '#3f5bf0', c2: '#38bdf8', path: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h2 M18 14h2 M14 18h2 M18 18h2' },
  { name: 'Save', a: 300, y: '4.6rem', c1: '#8b5cf6', c2: '#3f5bf0', path: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M5 20c.8-3.4 3.6-5 7-5s6.2 1.6 7 5' },
]

export default function HeroScene() {
  return (
    <DepthTilt className="h3-scene">
      <div className="h3-tilt">
        <div className="h3-world">
          <div className="h3-floor" />

          <div className="h3-card">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <i key={n} className="h3-edge" style={{ ['--n' as string]: n }} />
            ))}
            <div className="h3-face">
              <span className="h3-photo" />
              <span className="h3-lines"><i /><i /></span>
              <span className="h3-btns"><i /><i /><i /><i /></span>
              <span className="h3-save" />
            </div>
          </div>

          <div className="h3-orbit">
            {ORBIT.map((o) => (
              <span
                key={o.name}
                className="h3-item"
                style={{ ['--a' as string]: `${o.a}deg`, ['--y' as string]: o.y, ['--c1' as string]: o.c1, ['--c2' as string]: o.c2 }}
              >
                <svg viewBox="0 0 24 24"><path d={o.path} /></svg>
              </span>
            ))}
          </div>

          <span className="h3-chip c1">Contact saved</span>
          <span className="h3-chip c2">1 tap to call</span>
        </div>
      </div>
    </DepthTilt>
  )
}
