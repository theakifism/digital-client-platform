import ScrollStory from './scroll-story'

// "How a card works", told as a 3D scroll story. Everything drawn here is a decorative sample (no real data).
// Scenes: 1 the phone turns to face you with the card on it, 2 the one-tap buttons fly out,
// 3 the QR code drops in beside the link, 4 messages float up.
const SCENES = [
  { title: 'Your card', text: 'Your photo, name and details on one clean page.' },
  { title: 'One-tap buttons', text: 'Call, WhatsApp, email and save contact: one tap each.' },
  { title: 'One link and a QR code', text: 'Share it anywhere, or print the QR on anything.' },
  { title: 'Messages come to you', text: 'Visitors send you a message and you see it in your dashboard.' },
]

// A small pretend QR code: three corner squares and some dots. It is a picture only and cannot be scanned.
const QR = [
  '11111110101',
  '10000010010',
  '10111010111',
  '10111010001',
  '10111010110',
  '10000010101',
  '11111110010',
  '00000000111',
  '10110101001',
  '01001110110',
  '11010011011',
]

export default function HomeStory() {
  return (
    <section id="how" className="d-story-wrap" aria-labelledby="story-title">
      <h2 id="story-title">See how your card works</h2>
      <ScrollStory scenes={SCENES.length} className="d-story">
        <div className="d-stage">
          <div className="d-bg" aria-hidden="true">
            <i className="d-orb o1" />
            <i className="d-orb o2" />
            <i className="d-orb o3" />
          </div>

          <ol className="d-captions">
            {SCENES.map((scene, i) => (
              <li key={scene.title} className="d-cap">
                <span className="d-cap-no">{i + 1}</span>
                <span>
                  <strong>{scene.title}</strong>
                  <span className="d-cap-text">{scene.text}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="d-scene" aria-hidden="true">
            <div className="d-world">
              <div className="d-phone">
                <div className="d-screen">
                  <div className="d-card-top">
                    <span className="d-photo" />
                    <span className="d-name">Aarav Mehta</span>
                    <span className="d-role">Relationship Manager</span>
                  </div>
                  <div className="d-card-actions">
                    <span /><span /><span /><span />
                  </div>
                  <div className="d-card-save" />
                </div>
              </div>

              <span className="d-fly f1">Call</span>
              <span className="d-fly f2">WhatsApp</span>
              <span className="d-fly f3">Email</span>
              <span className="d-fly f4">Save contact</span>

              <div className="d-qr">
                <svg viewBox="0 0 11 11" shapeRendering="crispEdges">
                  {QR.flatMap((row, y) =>
                    row.split('').map((cell, x) => (cell === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" /> : null)),
                  )}
                </svg>
                <span className="d-link">yourname.link</span>
              </div>

              <span className="d-msg m1"><b>New message</b>Can we meet on Friday?</span>
              <span className="d-msg m2"><b>New message</b>Please call me back.</span>
              <span className="d-msg m3"><b>New message</b>Thanks for the card!</span>
            </div>
          </div>
        </div>
      </ScrollStory>
    </section>
  )
}
